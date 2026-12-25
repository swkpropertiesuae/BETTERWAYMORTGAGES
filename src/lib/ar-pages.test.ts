import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AR_AREAS } from '@/data/ar-areas';
import { AR_BANK_ASK, AR_BANK_TEXT } from '@/data/ar-bank-terms';
import { AR_CALC } from '@/data/ar-calcs';
import { BANK_TERMS, NO_TERMS } from '@/data/bank-terms';
import { BANKS } from '@/data/banks';
import { AR_COMMUNITIES, COMMUNITIES } from '@/data/communities';
import { AR_CALCS } from '@/data/tools';
import villas from '@/data/villa-prices.json';
import { CALCS } from '@/components/calc/registry';
import { arArea, arDevelopers, arProjects, arSimilar } from '@/lib/ar-areas';
import { arBank } from '@/lib/ar-banks';
import { areaPlaces, homeCost, pricedPlaces } from '@/lib/area-costs';
import { SITEMAPS } from '@/lib/feeds';
import { villaGroups } from '@/lib/villa-prices';

const community = (slug: string) => COMMUNITIES.find((c) => c.slug === slug)!;
const words = (text: string) => text.replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ');

/** Everything a visitor reads that was written for one page. */
const areaText = (slug: string) => {
  const a = arArea(community(slug));
  return [a.title, a.heading, a.capsule, ...a.points.flat(), ...a.faqs.flatMap((f) => [f.q, f.a])];
};
const bankText = (key: string) => {
  const b = arBank(BANKS.find((x) => x.key === key)!);
  return [b.heading, b.heading, b.capsule, b.place ?? '', ...b.points.flat(), ...b.faqs.flatMap((f) => [f.q, f.a])];
};
const calcText = (slug: string) => {
  const c = AR_CALC[slug];
  return [c.title, c.heading, c.capsule, ...c.steps.flat(), c.table.title, c.table.note ?? '', ...c.table.head, ...c.faqs.flatMap((f) => [f.q, f.a])];
};
const PAGES: [name: string, text: string[]][] = [
  ...AR_COMMUNITIES.map((s) => [s, areaText(s)] as [string, string[]]),
  ...BANKS.map((b) => [b.key, bankText(b.key)] as [string, string[]]),
  ...AR_CALCS.map((s) => [s, calcText(s)] as [string, string[]]),
];

test('every Arabic area, bank and calculator page has its own text', () => {
  assert.deepEqual(Object.keys(AR_AREAS).sort(), [...AR_COMMUNITIES].sort());
  assert.deepEqual(Object.keys(AR_BANK_TEXT).sort(), BANK_TERMS.map((t) => t.key).sort());
  assert.deepEqual(Object.keys(AR_BANK_ASK).sort(), Object.keys(NO_TERMS).sort());
  assert.deepEqual(Object.keys(AR_CALC).sort(), [...AR_CALCS].sort());
  const capsules = PAGES.map(([, t]) => t[2]);
  assert.equal(new Set(capsules).size, capsules.length, 'two pages open with the same lines');
  for (const slug of AR_COMMUNITIES) {
    const c = community(slug);
    assert.ok(c.ar && arDevelopers(c), slug);
    assert.equal(AR_AREAS[slug].points.length, 3, slug);
    assert.equal(arSimilar(c).length, 4, slug);
    assert.ok(arProjects(c).every((p) => p.href.startsWith('/handover/')), slug);
  }
});

test('Arabic pages use plain words, whole figures and Latin digits', () => {
  for (const [name, text] of PAGES) {
    for (const line of text) {
      assert.doesNotMatch(line, /undefined|NaN|Infinity|null|\bAED\b/, `${name}: ${line}`);
      assert.doesNotMatch(line, /[٠-٩]/, `${name}: Arabic-Indic digits`);
      assert.doesNotMatch(line, /عبء الدين|سقوف التمويل|LTV|DBR|الأفضل في|رقم واحد|الأول في الإمارات/, `${name}: ${line}`);
    }
  }
});

test('an Arabic page shares few of its sentences with the others', () => {
  const at = new Map<string, Set<string>>();
  const grams = (text: string[]) => text.flatMap((line) => words(line).map((_, i, w) => w.slice(i, i + 8)).filter((g) => g.length === 8).map((g) => g.join(' ')));
  for (const [name, text] of PAGES) for (const g of grams(text)) at.set(g, (at.get(g) ?? new Set()).add(name));
  for (const [name, text] of PAGES) {
    // RAKislamic is a brand of RAKBANK: the same terms are the same terms.
    if (name === 'rakislamic' || name === 'rakbank') continue;
    const all = grams(text);
    const shared = all.filter((g) => at.get(g)!.size > 1).length / all.length;
    assert.ok(shared < 0.45, `${name}: ${Math.round(shared * 100)}% of its phrases are on another page`);
  }
});

test('Arabic calculators show no English words, and link to pages that exist', () => {
  const pages = new Set(Object.values(SITEMAPS).flat());
  for (const slug of AR_CALCS) {
    const def = CALCS[slug];
    const out = def.compute(Object.fromEntries(def.inputs.map((i) => [i.k, i.def])));
    const seen = [out.hero, ...out.rows].flatMap((r) => [r.label.ar, typeof r.v === 'object' ? r.v.ar : typeof r.v === 'string' ? r.v : '']);
    seen.push(...(out.bars ?? []).map((b) => b.label.ar), out.note?.ar ?? '', ...def.inputs.map((i) => i.label.ar));
    for (const line of seen) assert.doesNotMatch(line, /[A-Za-z]{2,}/, `${slug}: ${line}`);
    for (const [title, href] of AR_CALC[slug].next) assert.ok(pages.has(href), `${slug}: ${title} → ${href}`);
    AR_CALC[slug].table.rows.forEach((r) => assert.equal(r.cells.length, AR_CALC[slug].table.head.length - 1, slug));
  }
});

test('villa prices are typical of real sales and stay out of the apartment list', () => {
  for (const [slug, { groups, latest }] of Object.entries(villas.areas)) {
    assert.equal(community(slug)?.emirate, 'dubai', slug);
    for (const g of groups) {
      assert.ok(g.sales >= 10, `${slug}, ${g.en}: ${g.sales} sales`);
      assert.ok(g.low <= g.price && g.price <= g.high && g.price > 1_000_000, `${slug}, ${g.en}`);
      assert.ok(homeCost(g.price).cash.total > g.price * 0.2, g.en);
      assert.match(g.ar, /[\u0600-\u06ff]/);
    }
    for (const s of latest) assert.ok(s.price > 500_000 && s.date <= villas.dataThrough, `${slug}: ${s.name}`);
  }
  // The Land Department files another developer's towers under the same area, so an apartment price there is not The Valley's.
  assert.equal(areaPlaces('the-valley-by-emaar').length, 0);
  assert.ok(!pricedPlaces().some((p) => p.community.slug === 'the-valley-by-emaar'));
  assert.equal(villaGroups('the-valley-by-emaar').length, 2);
});
