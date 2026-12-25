// Refreshes src/data/eibor-snapshot.json, the dated fixings the site shows whenever the live request cannot reach CBUAE.
//
// Automatic: npm run eibor:refresh
//   1. Asks the CBUAE data address, which has today's fixing. It answers GitHub, and our live site, with a bot check.
//      We respect that and do not work around it.
//   2. Otherwise reads the official workbook CBUAE offers for download, which it updates at the start of each month.
//   So the saved fixing is never more than about a month old by itself. Past FRESH_DAYS the run gives a warning: someone
//   can add the latest day by hand. Past STALE_DAYS it fails, because then the workbook could not be read either.
//
// By hand: copy one day's fixing from https://centralbank.ae/en/forex-eibor/eibor-rates/ into the
//   "Refresh EIBOR snapshot" workflow's form (Actions tab, Run workflow), or locally:
//   EIBOR_DATE=2026-12-18 EIBOR_OVERNIGHT=3.6 EIBOR_1M=4.1 EIBOR_3M=4.2 EIBOR_6M=4.6 EIBOR_1Y=4.8 npm run eibor:refresh
//   EIBOR_VALUE_DATE is optional (default: two UAE business days later). Entering a saved date again corrects it.
import { readFileSync, writeFileSync } from 'node:fs';
import { EIBOR_SOURCE, fetchCbuae, fetchEiborHistory, fixingFromInput, mergeFixings, type Fixing } from '../src/lib/eibor.ts';
import { parseWorkbook, workbookUrl } from './eibor-workbook.ts';

const FRESH_DAYS = 7; // matches the 'stale' label in /api/market/eibor
const STALE_DAYS = 40; // the longest month, plus time for CBUAE to post the workbook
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
    const latest = save(mergeFixings(current.history, [fixing]));
    console.log(`Saved the ${fixing.date} fixing (3M ${fixing.threeMonth}%, value date ${fixing.valueDate}). Latest saved fixing: ${latest.date}.`);
  } catch (e) {
    console.log(`::error::Nothing saved. ${e instanceof Error ? e.message : String(e)}.`);
    process.exitCode = 1;
  }
} else {
  const reason = (e: unknown) => (e instanceof Error ? e.message : String(e));
  const problems: string[] = [];
  let found: Fixing[] = [];
  try { found = await fetchEiborHistory({}, 20000); } catch (e) {
    problems.push(reason(e));
    let url = EIBOR_SOURCE; // the page that links the workbook, then the workbook itself
    try {
      url = workbookUrl((await fetchCbuae(url, {}, 20000)).toString('utf8'));
      found = parseWorkbook(await fetchCbuae(url, {}, 20000));
      console.log(`Read ${found.length} fixings up to ${found[found.length - 1].date} from ${url}`);
    } catch (e2) { problems.push(`Monthly workbook (${new URL(url).pathname}: ${reason(e2)})`); }
  }
  const history = mergeFixings(current.history, found);
  let latest = current.latest;
  if (JSON.stringify(history) === JSON.stringify(mergeFixings(current.history, []))) console.log(`Nothing new. The saved fixing stays ${latest.date}.`);
  else { latest = save(history); console.log(`Snapshot updated: ${current.latest.date} -> ${latest.date} (3M ${latest.threeMonth}%).`); }

  const age = Math.floor((Date.now() - Date.parse(latest.date + 'T00:00:00Z')) / 86400000);
  const byHand = `Add the latest fixing by hand: Actions tab, "Refresh EIBOR snapshot", Run workflow, with the rates from ${EIBOR_SOURCE}`;
  const note = `${problems.length ? problems.join('. ') + '. ' : ''}The saved fixing is ${latest.date}, ${age} days old.`;
  if (age > STALE_DAYS) {
    console.log(`::error::${note} ${byHand}`);
    process.exitCode = 1;
  } else if (age > FRESH_DAYS) console.log(`::warning::${note} ${byHand}`);
  else console.log(note);
}
