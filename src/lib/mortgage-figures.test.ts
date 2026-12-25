import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import rates from '../data/exchange-rates.json' with { type: 'json' };
import { AR_PRODUCTS } from '../data/ar.ts';
import { BANK_TERMS } from '../data/bank-terms.ts';
import { COUNTRIES } from '../data/countries.ts';
import { PRODUCTS } from '../data/products.ts';
import { countryCard, countryFaqs, countryTable, inCurrency, officeSpans, perDollar, placesFor, shownIn } from './country-figures.ts';
import { figures, lendingLimit, purchase, relatedTo } from './mortgage-figures.ts';
import { earlySettlementFee, switchingCost } from './math.ts';

const pages = [...PRODUCTS.map((p) => [p.slug, 'en'] as const), ...Object.keys(AR_PRODUCTS).map((s) => [s, 'ar'] as const)];

test('every mortgage page has a panel and full tables, with no broken figure', () => {
  for (const [slug, lang] of pages) {
    const { card, tables } = figures(slug, lang);
    assert.equal(card.rows.length, 4, slug);
    assert.ok(tables.length, slug);
    for (const t of tables) {
      assert.equal(new Set(t.rows.map((r) => r.name)).size, t.rows.length, `${slug}: ${t.title} repeats a row name`);
      for (const r of t.rows) assert.equal(r.cells.length, t.head.length - 1, `${slug}: ${t.title}, ${r.name}`);
    }
    assert.doesNotMatch(JSON.stringify([card, tables]), /NaN|undefined|Infinity|null/, `${slug} ${lang}`);
  }
});

test('the English and Arabic pages show the same number of tables and rows', () => {
  for (const slug of Object.keys(AR_PRODUCTS)) {
    const shape = (lang: 'en' | 'ar') => figures(slug, lang).tables.map((t) => [t.head.length, t.rows.length]);
    assert.deepEqual(shape('ar'), shape('en'), slug);
    assert.doesNotMatch(JSON.stringify(figures(slug, 'ar')).replace(/dubairealestatedata\.com/g, ''), /[A-Za-z]{4,} [a-z]{3,}/, `${slug}: English words on the Arabic page`);
  }
});

test('the lending limits are the Central Bank’s', () => {
  assert.equal(lendingLimit(5_000_000), 80);
  assert.equal(lendingLimit(5_000_001), 70);
  assert.equal(lendingLimit(5_000_000, 'national'), 85);
  assert.equal(lendingLimit(6_000_000, 'national'), 75);
  assert.equal(lendingLimit(1_000_000, 'expat', 'second'), 60);
  assert.equal(lendingLimit(9_000_000, 'national', 'second'), 65);
});

test('cash needed is the deposit and the purchase costs', () => {
  const p = purchase(1_500_000, 80);
  assert.equal(p.down, 300_000);
  assert.ok(Math.abs(p.total - p.down - p.fees) < 1);
  assert.ok(p.fees > 1_500_000 * 0.06 && p.fees < 1_500_000 * 0.08);
});

test('switching costs count every part: exit fee, registration, trustee office and valuation', () => {
  assert.equal(earlySettlementFee(500_000), 5_250);
  assert.equal(earlySettlementFee(3_000_000), 10_500);
  assert.equal(switchingCost(1_000_000), 10_500 + 2_500 + 290 + 4_200 + 3_150);
  assert.ok(switchingCost(800_000) * 3 > switchingCost(2_400_000) * 2);
});

test('set-up fees on a large loan respect each bank’s cap', () => {
  const row = (bank: string) => figures('mega-loans-luxury-villas').tables[1].rows.find((r) => r.name.includes(bank))!.cells[1];
  assert.equal(row('ADCB'), 'AED 52,500');
  assert.equal(row('Ajman'), 'AED 58,800');
  assert.equal(row('Islamic'), 'Up to AED 31,500');
});

test('links between pages lead to pages that exist', () => {
  for (const p of PRODUCTS) {
    assert.equal(p.related.length, 3, p.slug);
    assert.ok(relatedTo(p.slug).every((x) => x && x.slug !== p.slug), p.slug);
  }
  const slugs = new Set(COUNTRIES.map((c) => c.slug));
  for (const c of COUNTRIES) {
    assert.equal(new Set(c.near).size, 4, c.slug);
    assert.ok(c.near.every((s) => slugs.has(s) && s !== c.slug), c.slug);
  }
});

test('every country page has its own opening, rules and sums', () => {
  assert.equal(COUNTRIES.length, 25);
  assert.equal(new Set(COUNTRIES.map((c) => c.lead)).size, 25);
  assert.equal(new Set(COUNTRIES.map((c) => placesFor(c).map((x) => x.place.label).join())).size, 25, 'two countries show the same three places');
  for (const c of COUNTRIES) {
    assert.ok(c.home.length >= 2 && c.home.length <= 3, c.slug);
    for (const s of c.sources) assert.equal(new URL(s.url).protocol, 'https:');
    const text = JSON.stringify([countryCard(c), countryTable(c), countryFaqs(c)]);
    assert.doesNotMatch(text, /NaN|undefined|Infinity|null/, c.slug);
    assert.equal(new Set(placesFor(c).map((x) => x.place.label)).size, 3, c.slug);
    assert.match(officeSpans(c).january, /^\d\d:\d\d to \d\d:\d\d$/);
  }
  const uk = officeSpans(COUNTRIES.find((c) => c.slug === 'uk')!);
  assert.deepEqual(uk, { january: '05:25 to 14:30', july: '06:25 to 15:30' });
});

test('exchange rates are dated and cover the currencies the pages name', () => {
  assert.match(rates.date!, /^20\d\d-\d\d-\d\d$/);
  for (const c of COUNTRIES) for (const code of c.fx) assert.ok(perDollar(code), `${c.slug}: ${code}`);
  assert.equal(inCurrency(3_672_500, 'USD'), '$1 million');
  assert.equal(inCurrency(3_672_500, 'SAR'), 'SAR 3.75 million');
  assert.match(inCurrency(1_500_000, 'INR'), /crore$/);
  assert.deepEqual(shownIn(COUNTRIES.find((c) => c.slug === 'egypt')!), ['USD']);
});

test('plain words: no jargon, no filler and no claims we cannot prove', () => {
  for (const f of ['src/data/products.ts', 'src/data/countries.ts', 'src/lib/mortgage-figures.ts', 'src/lib/country-figures.ts']) {
    const text = readFileSync(f, 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*\*)/.test(l)).join('\n').replaceAll('dbr-borrowing-power', '');
    assert.doesNotMatch(text, /\b(LTV|DBR|bespoke|seamless|leading broker|guaranteed|lowest rate in|best rates?|statutory limit|leverage)\b/i, f);
    assert.doesNotMatch(text, /confirm(ed)? in writing with/i, f);
  }
});

test('banks named on the pages are ones whose documents we hold', () => {
  const keys = new Set(BANK_TERMS.map((t) => t.key));
  for (const m of readFileSync('src/lib/mortgage-figures.ts', 'utf8').matchAll(/\[\['?([a-z-]+)', '/g)) assert.ok(keys.has(m[1]), m[1]);
});
