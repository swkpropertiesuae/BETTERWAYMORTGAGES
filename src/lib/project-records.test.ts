import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import data from '@/data/project-records.json';
import { DEVELOPERS, PROJECTS, areasOf } from '@/data/handover';
import { emi } from '@/lib/math';
import { SITEMAPS } from '@/lib/feeds';
import { handoverCost, headline, inBand, PRICE_BANDS, projectRecords, projectRows, RECORD_SOURCE, similarProjects, soldAs, type ProjectRecord } from '@/lib/project-records';

const all = Object.entries(data.projects) as unknown as [string, ProjectRecord[]][];

test('every record belongs to a project page, links to its source and carries sane figures', () => {
  for (const [slug, records] of all) {
    assert.ok(PROJECTS.some((p) => p.slug === slug), slug);
    for (const r of records) {
      assert.match(r.url, /^https:\/\/www\.dubairealestatedata\.com\/projects\//, slug);
      assert.ok(r.ready <= r.sales && r.sales <= r.total, r.name);
      if (r.price) {
        assert.ok(r.priced! >= 5 && (r.priced! >= 20 || r.priced! >= r.sales / 2), `${r.name}: ${r.priced} of ${r.sales} sales cannot speak for the project`);
        assert.ok(r.price > 300_000 && r.price < 100_000_000, `${r.name}: AED ${r.price}`);
        if (r.low && r.high) assert.ok(r.low <= r.price && r.price <= r.high, r.name);
      }
      if (r.register) assert.ok(r.register.built >= 0 && r.register.built < 100 && r.register.planned > RECORD_SOURCE.through, r.name);
    }
  }
  assert.match(RECORD_SOURCE.name, /Dubai Land Department open data/);
});

test('every page with record figures shows the credit the licence asks for', () => {
  const dir = 'src/app/(en)/handover';
  assert.match(readFileSync(`${dir}/[developer]/[project]/page.tsx`, 'utf8'), /<RecordSource/);
  for (const page of ['page.tsx', '[developer]/page.tsx']) assert.match(readFileSync(`${dir}/${page}`, 'utf8'), /<RecordCredit/);
});

test('the last payment follows the central bank limits', () => {
  const half = handoverCost(2_000_000, 50);
  assert.equal(half.owed, 1_000_000);
  assert.equal(half.loan, 1_000_000);
  assert.equal(half.topUp, 0);
  assert.ok(half.fees < 0.01 * 2_000_000, 'the 4% fee is not charged again');
  assert.ok(emi(half.loan, 6.5, 25) <= half.income / 2);
  // Above AED 5M a bank lends an expat resident at most 70%, so 80% left needs cash as well.
  const big = handoverCost(10_000_000, 80);
  assert.equal(big.loan, 7_000_000);
  assert.equal(big.topUp, 1_000_000);
  assert.ok(big.cash > big.topUp);
});

test('homes registered by plot never count as finished homes', () => {
  for (const [slug, records] of all) if (records.some((r) => r.recent.some((s) => s.home.includes('by plot')))) assert.equal(soldAs(records), 'unknown', slug);
  assert.equal(soldAs(projectRecords('marina-shores')), 'off-plan');
});

test('the overview lists every priced project once, and the rest by name', () => {
  const rows = projectRows();
  assert.equal(rows.length, PROJECTS.length);
  const listed = PRICE_BANDS.flatMap((b) => inBand(rows, b));
  assert.equal(new Set(listed).size, listed.length);
  assert.equal(listed.length, PROJECTS.filter((p) => headline(p.slug)).length);
  for (const r of listed) assert.equal(similarProjects(r.project.slug).length, 3, r.project.slug);
});

test('projects sit under a known developer, and moved pages redirect to a page that exists', () => {
  for (const p of PROJECTS) assert.ok(DEVELOPERS.some((d) => d.slug === p.dev), p.slug);
  const pages = new Set(Object.values(SITEMAPS).flat());
  const moved = [...readFileSync('next.config.mjs', 'utf8').matchAll(/\['(\/handover\/[^']+)', '(\/handover\/[^']+)'\]/g)];
  assert.equal(moved.length, 10);
  for (const [, from, to] of moved) assert.ok(!pages.has(from) && pages.has(to), `${from} → ${to}`);
  // "Dubai" alone must not match every community whose name starts with it.
  assert.deepEqual(areasOf(PROJECTS.find((p) => p.slug === 'marina-shores')!).map((c) => c.slug), ['dubai-marina']);
});
