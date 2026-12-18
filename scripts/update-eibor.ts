// Refreshes src/data/eibor-snapshot.json, the dated fixings the site shows whenever the live request cannot reach CBUAE.
//
// Automatic: npm run eibor:refresh
//   Reads CBUAE. CBUAE answers most automated requests with a bot check, so this often cannot read it. It then fails
//   only when the saved fixing is more than STALE_DAYS old, so the daily workflow turns red when there is work to do.
//
// By hand: copy one day's fixing from https://centralbank.ae/en/forex-eibor/eibor-rates/ into the
//   "Refresh EIBOR snapshot" workflow's form (Actions tab, Run workflow), or locally:
//   EIBOR_DATE=2026-12-18 EIBOR_OVERNIGHT=3.6 EIBOR_1M=4.1 EIBOR_3M=4.2 EIBOR_6M=4.6 EIBOR_1Y=4.8 npm run eibor:refresh
//   EIBOR_VALUE_DATE is optional (default: two UAE business days later). Entering a saved date again corrects it.
import { readFileSync, writeFileSync } from 'node:fs';
import { EIBOR_SOURCE, fetchEiborHistory, fixingFromInput, mergeFixing, type Fixing } from '../src/lib/eibor.ts';

const STALE_DAYS = 7; // matches the 'stale' label in /api/market/eibor
const file = new URL('../src/data/eibor-snapshot.json', import.meta.url);
const text = readFileSync(file, 'utf8');
const current = JSON.parse(text) as { latest: Fixing; history: Fixing[] };
const eol = text.includes('\r\n') ? '\r\n' : '\n'; // keep the file's line endings so a new fixing is a small diff
const save = (history: Fixing[]) => {
  const latest = history[history.length - 1];
  const json = JSON.stringify({ status: 'snapshot', source: EIBOR_SOURCE, retrievedAt: new Date().toISOString(), latest, history }, null, 2);
  writeFileSync(file, json.replaceAll('\n', eol) + eol);
  return latest;
};
const env = process.env;

if (env.EIBOR_DATE?.trim()) {
  try {
    const fixing = fixingFromInput({ date: env.EIBOR_DATE, valueDate: env.EIBOR_VALUE_DATE, overnight: env.EIBOR_OVERNIGHT, oneMonth: env.EIBOR_1M, threeMonth: env.EIBOR_3M, sixMonth: env.EIBOR_6M, oneYear: env.EIBOR_1Y });
    const latest = save(mergeFixing(current.history, fixing));
    console.log(`Saved the ${fixing.date} fixing (3M ${fixing.threeMonth}%, value date ${fixing.valueDate}). Latest saved fixing: ${latest.date}.`);
  } catch (e) {
    console.log(`::error::Nothing saved. ${e instanceof Error ? e.message : String(e)}.`);
    process.exitCode = 1;
  }
} else {
  try {
    const history = await fetchEiborHistory({}, 20000);
    const latest = history[history.length - 1];
    if (latest.date <= current.latest.date) console.log(`Snapshot already current (${current.latest.date}).`);
    else { save(history); console.log(`Snapshot updated: ${current.latest.date} -> ${latest.date} (3M ${latest.threeMonth}%).`); }
  } catch (e) {
    const age = Math.floor((Date.now() - Date.parse(current.latest.date + 'T00:00:00Z')) / 86400000);
    const why = `Could not read CBUAE: ${e instanceof Error ? e.message : String(e)}. The saved fixing is ${current.latest.date}, ${age} days old.`;
    if (age <= STALE_DAYS) console.log(`::notice::${why}`);
    else {
      console.log(`::error::${why} Add the latest fixing by hand: Actions tab, "Refresh EIBOR snapshot", Run workflow, with the rates from ${EIBOR_SOURCE}`);
      process.exitCode = 1;
    }
  }
}
