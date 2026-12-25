#!/usr/bin/env node
// Rebuilds src/data/project-records.json from the open project files of Dubai Real Estate Data: registered sales and
// the project register of the Dubai Land Department, free to reuse with the credit shown on every page (CC BY 4.0).
//   node scripts/update-project-records.mjs            downloads the files (www.dubairealestatedata.com must be allowed)
//   node scripts/update-project-records.mjs <folder>   uses files already downloaded, one <record>.json each
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

// Our project page → the official records it covers. Left out when no record matches: Abu Dhabi, Ras Al Khaimah and
// projects the Land Department records under a name we could not match with certainty.
const SOURCES = JSON.parse(readFileSync(new URL('./project-sources.json', import.meta.url), 'utf8'));
const dir = process.argv[2];
const r = Math.round;

async function load(slug) {
  if (dir) return JSON.parse(readFileSync(path.join(dir, `${slug}.json`), 'utf8'));
  await new Promise((done) => setTimeout(done, 150));
  const res = await fetch(`https://www.dubairealestatedata.com/data/projects/${slug}.json`, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${slug}: HTTP ${res.status}`);
  return res.json();
}

/** The register writes companies in capitals. */
const company = (s) =>
  s.toLowerCase().replace(/(^|[\s(&-])([a-z])/g, (m) => m.toUpperCase()).replace(/\b(l\.?l\.?c|p\.?j\.?s\.?c|dwc|spv|fzco|fze)\b/gi, (m) => m.toUpperCase());

/** The Valley - Elora → The Valley, Elora; Tilal AL Furjan- Phase One → Tilal Al Furjan, Phase One. */
const title = (s) =>
  s.replace(/^MR\. ?C /, 'Mr. C ').replace(/ -\s?(\d)/, ' $1').replace(/\s?- (?=Phase)/g, ' ').replace(/\s?- /g, ', ').replace(/ By /g, ' by ').replace(/\bAL\b/g, 'Al').replace(/^The Beach and/, 'Beach and').replace('Hills (2)', 'Hills 2').replace('ALDAR', 'Aldar').replace('by Al Dar', 'by Aldar');

// How the records name a home, in the words a buyer uses. Villas are registered as a building or as their plot.
const home = (s) => ({ 'Land plot': 'Villa or townhouse, by plot', Building: 'Villa or townhouse', Villa: 'Villa or townhouse', 'Villas and townhouses': 'Villa or townhouse' })[s] ?? s.replace(/s$/, '');

function record(d) {
  const p = d.prices;
  const g = d.register;
  const out = { name: title(d.name), url: d.url, sales: p.sales12m, ready: p.readySales12m, total: p.salesOnRecord, first: p.firstRecordedSale };
  // A median must speak for the project: at least five sales, and either 20 of them or half of all sales (villas sold by
  // plot are left out of it). A bulk registration would drown the ordinary sales.
  const n = p.medianPriceAed.n;
  if (p.medianPriceAed.value && n >= 5 && (n >= 20 || n >= p.sales12m / 2) && !p.bulkRegistration) {
    Object.assign(out, { price: r(p.medianPriceAed.value), priced: n, sqft: r(p.medianPricePerSqftAed.value) });
    if (p.middle50PriceAed) [out.low, out.high] = p.middle50PriceAed.map(r);
    out.sizes = p.bySize.filter((s) => s.medianPriceAed.value).map((s) => ({ home: home(s.size), price: r(s.medianPriceAed.value), sales: s.medianPriceAed.n, sqm: r(s.medianSizeSqm) }));
  }
  out.recent = p.latestSales.map((s) => ({ date: s.date, home: home(s.unit), ready: s.sale === 'ready', sqm: r(s.sizeSqm), price: r(s.priceAed) }));
  if (g) out.register = { company: company(g.developer), built: Math.floor(g.completionPct), units: g.unitsRegistered, started: g.registeredStart, planned: g.expectedCompletion };
  return out;
}

const projects = {};
const through = new Set();
for (const [page, slugs] of Object.entries(SOURCES)) {
  projects[page] = [];
  for (const slug of slugs) {
    const d = await load(slug);
    through.add(d.provenance.dataThrough);
    projects[page].push(record(d));
  }
}
if (through.size > 1) throw new Error(`The files cover different dates: ${[...through].join(', ')}. Download them again on one day.`);

const json = JSON.stringify(
  {
    source: 'Dubai Real Estate Data (dubairealestatedata.com), based on Dubai Land Department open data',
    sourceUrl: 'https://www.dubairealestatedata.com/projects',
    licence: 'CC BY 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    dataThrough: [...through][0],
    projects,
  },
  null,
  1,
).replace(/\{\s*("(?:date|home|company)":[^{}]*?)\s*\}/g, (_, body) => `{ ${body.replace(/\s*\n\s*/g, ' ')} }`);
writeFileSync(new URL('../src/data/project-records.json', import.meta.url), `${json}\n`);
console.log(`${Object.keys(projects).length} pages, ${Object.values(projects).flat().length} records, sales to ${[...through][0]}`);
