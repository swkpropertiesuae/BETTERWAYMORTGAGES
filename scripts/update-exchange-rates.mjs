// Refreshes src/data/exchange-rates.json, used on the pages for buyers abroad, from the European Central Bank's daily
// reference rates. Run by hand when the area prices are refreshed: node scripts/update-exchange-rates.mjs
// Currencies fixed to the US dollar (dirham, riyals, dinars) are not read here; they are set in src/lib/country-figures.ts.
import { readFileSync, writeFileSync } from 'node:fs';

const URL_DAILY = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';
const WANTED = ['GBP', 'EUR', 'INR', 'CAD', 'SGD', 'HKD', 'AUD', 'CHF', 'CNY', 'TRY', 'ZAR', 'SEK', 'NOK', 'DKK', 'PLN', 'CZK', 'BRL', 'MXN'];
const FILE = new URL('../src/data/exchange-rates.json', import.meta.url);

const res = await fetch(URL_DAILY);
if (!res.ok) throw new Error(`European Central Bank answered ${res.status}`);
const xml = await res.text();
const date = xml.match(/time=['"](\d{4}-\d{2}-\d{2})['"]/)?.[1];
const perEuro = Object.fromEntries([...xml.matchAll(/currency=['"]([A-Z]{3})['"]\s+rate=['"]([\d.]+)['"]/g)].map(([, code, rate]) => [code, Number(rate)]));
perEuro.EUR = 1;
if (!date || !(perEuro.USD > 0.5 && perEuro.USD < 2)) throw new Error('The rates file does not look right; nothing was changed');
const missing = WANTED.filter((c) => !(perEuro[c] > 0));
if (missing.length) throw new Error(`No rate for ${missing.join(', ')}; nothing was changed`);

const old = JSON.parse(readFileSync(FILE, 'utf8'));
const perDollar = Object.fromEntries(WANTED.map((c) => [c, Number((perEuro[c] / perEuro.USD).toFixed(5))]));
for (const c of WANTED) {
  const before = old.perDollar[c];
  if (before && Math.abs(perDollar[c] / before - 1) > 0.25) throw new Error(`${c} moved by more than a quarter since ${old.date}; check it by hand`);
}
writeFileSync(FILE, `${JSON.stringify({ ...old, date, perDollar }, null, 2)}\n`);
console.log(`Rates of ${date} saved for ${WANTED.length} currencies`);
