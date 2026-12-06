// Refreshes src/data/eibor-snapshot.json from CBUAE: the dated fallback the site shows whenever the
// live request cannot reach CBUAE. Run from a machine that can reach centralbank.ae:
//   npm run eibor:refresh
import { readFileSync, writeFileSync } from 'node:fs';
import { EIBOR_SOURCE, fetchEiborHistory } from '../src/lib/eibor.ts';

const file = new URL('../src/data/eibor-snapshot.json', import.meta.url);
const current = JSON.parse(readFileSync(file, 'utf8')) as { latest: { date: string } };
const history = await fetchEiborHistory({}, 20000);
const latest = history[history.length - 1];
if (latest.date <= current.latest.date) {
  console.log(`Snapshot already current (${current.latest.date}).`);
} else {
  const next = { status: 'snapshot', source: EIBOR_SOURCE, retrievedAt: new Date().toISOString(), latest, history };
  writeFileSync(file, JSON.stringify(next, null, 2) + '\n');
  console.log(`Snapshot updated: ${current.latest.date} -> ${latest.date} (3M ${latest.threeMonth}%).`);
}
