#!/usr/bin/env node
// Rebuilds src/data/villa-prices.json: what villas and townhouses sold for in the communities where the Land Department
// publishes no median, because villas are often registered by plot. Source: the open project files of Dubai Real Estate
// Data (CC BY 4.0, credit shown on every page).
//   node scripts/update-villa-prices.mjs            downloads the files (www.dubairealestatedata.com must be allowed)
//   node scripts/update-villa-prices.mjs <folder>   uses files already downloaded, one <record>.json each
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const SOURCES = JSON.parse(readFileSync(new URL('./villa-sources.json', import.meta.url), 'utf8'));
const VILLA = new Set(['Land plot', 'Building', 'Villa', 'Villas and townhouses']);
/** Fewer sales than this do not make a typical price. */
const LEAST = 10;
const dir = process.argv[2];

async function load(slug) {
  if (dir) return JSON.parse(readFileSync(path.join(dir, `${slug}.json`), 'utf8'));
  await new Promise((done) => setTimeout(done, 150));
  const res = await fetch(`https://www.dubairealestatedata.com/data/projects/${slug}.json`, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${slug}: HTTP ${res.status}`);
  return res.json();
}
const at = (sorted, share) => {
  const i = (sorted.length - 1) * share;
  const low = Math.floor(i);
  return Math.round(sorted[low] + (sorted[Math.min(low + 1, sorted.length - 1)] - sorted[low]) * (i - low));
};
/** Arabian Ranches lll - Anya → Arabian Ranches III, Anya. */
const title = (s) => s.replace(/\blll\b/g, 'III').replace(/\bll\b/g, 'II').replace(/\bAL\b/g, 'Al').replace(/_/g, ' ').replace(/ ?- ?(?=[A-Z])/g, ', ').replace(/ +/g, ' ').replace(/\b([A-Z])([A-Z]{3,})\b/g, (_, a, b) => (a + b === 'DAMAC' ? 'DAMAC' : a + b.toLowerCase()));

const areas = {};
const through = new Set();
for (const [page, groups] of Object.entries(SOURCES)) {
  const all = [];
  areas[page] = { groups: [], latest: [] };
  for (const { en, ar, from } of groups) {
    const sales = [];
    for (const slug of from) {
      const d = await load(slug);
      through.add(d.provenance.dataThrough);
      const year = new Date(`${d.provenance.dataThrough}T00:00:00Z`);
      year.setUTCFullYear(year.getUTCFullYear() - 1);
      const start = year.toISOString().slice(0, 10);
      // The files list the last ten sales of each phase.
      for (const s of d.prices.latestSales) if (s.date > start && VILLA.has(s.unit)) sales.push({ date: s.date, name: title(d.name), price: Math.round(s.priceAed) });
    }
    if (sales.length < LEAST) throw new Error(`${page}, ${en}: only ${sales.length} sales`);
    const prices = sales.map((s) => s.price).sort((a, b) => a - b);
    areas[page].groups.push({ en, ar, price: at(prices, 0.5), low: at(prices, 0.25), high: at(prices, 0.75), sales: sales.length });
    all.push(...sales);
  }
  // One line per phase, so the list shows the whole community. A share of a home or a family transfer would mislead: left out.
  const seen = new Set();
  const least = Math.min(...areas[page].groups.map((g) => g.low)) / 2;
  areas[page].latest = all.sort((a, b) => b.date.localeCompare(a.date) || b.price - a.price).filter((s) => s.price >= least && !seen.has(s.name) && seen.add(s.name)).slice(0, 5);
}
if (through.size > 1) throw new Error(`The files cover different dates: ${[...through].join(', ')}. Download them again on one day.`);

const json = JSON.stringify({
  source: 'Dubai Real Estate Data (dubairealestatedata.com), based on Dubai Land Department open data',
  sourceUrl: 'https://www.dubairealestatedata.com/projects',
  licence: 'CC BY 4.0',
  licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
  dataThrough: [...through][0],
  areas,
}, null, 1).replace(/\{\s*("(?:en|date)":[^{}]*?)\s*\}/g, (_, body) => `{ ${body.replace(/\s*\n\s*/g, ' ')} }`);
writeFileSync(new URL('../src/data/villa-prices.json', import.meta.url), `${json}\n`);
console.log(`${Object.keys(areas).length} communities, sales registered up to ${[...through][0]}`);
