import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import data from '@/data/area-prices.json';
import { COMMUNITIES, AREA_GUIDES } from '@/data/communities';
import { SEO_TOPICS } from '@/data/seo-topics';
import { areaPlaces, depositPct, homeCost, PRICE_SOURCE, pricedPlaces, similarlyPriced } from '@/lib/area-costs';
import { emi } from '@/lib/math';
import { SITEMAPS } from '@/lib/feeds';
import { lastmod } from '@/lib/lastmod';

test('every price belongs to a Dubai community page and names its source', () => {
  for (const [slug, places] of Object.entries(data.areas)) {
    assert.equal(COMMUNITIES.find((c) => c.slug === slug)?.emirate, 'dubai', slug);
    for (const p of areaPlaces(slug)) {
      assert.match(p.url, /^https:\/\/www\.dubairealestatedata\.com\//, slug);
      assert.ok(p.price > 300_000 && p.price < 20_000_000, `${slug}: AED ${p.price}`);
      assert.ok(p.sales >= 40, `${slug}: only ${p.sales} sales, too few for a typical price`);
      if (p.low && p.high) assert.ok(p.low <= p.price && p.price <= p.high, slug);
        p.beds.forEach((b, i) => assert.ok(b.sales >= 20 && (!i || b.beds > p.beds[i - 1].beds), `${slug}: ${b.beds} bedrooms`));
    }
    assert.ok(places.length);
  }
  assert.match(PRICE_SOURCE.through, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(PRICE_SOURCE.name, /Dubai Land Department open data/);
  for (const page of ['src/app/(en)/areas/[emirate]/page.tsx', 'src/app/(en)/areas/[emirate]/[community]/page.tsx', 'src/app/(ar)/ar/areas/[emirate]/[community]/page.tsx']) {
    assert.match(readFileSync(page, 'utf8'), /<PriceSource/, `${page} shows prices without the credit the licence asks for`);
  }
});

test('the cost of a home follows the central bank limits', () => {
  assert.equal(depositPct(5_000_000), 20);
  assert.equal(depositPct(5_000_001), 30);
  const c = homeCost(2_000_000);
  assert.equal(c.cash.down, 400_000);
  assert.equal(c.cash.loan, 1_600_000);
  assert.ok(c.cash.total > c.cash.down + 0.06 * 2_000_000);
  assert.ok(emi(1_600_000, 6.5, 25) <= c.income / 2, 'the stress-tested payment stays within half the income');
  assert.ok(1_600_000 <= c.income * 84, 'the loan stays within seven years of income');
  assert.equal(homeCost(700_000).income, 15_000, 'a small loan still needs the salary most banks start at');
});

test('areas are ranked by price and linked to similar ones', () => {
  const rows = pricedPlaces();
  rows.forEach((r, i) => i && assert.ok(r.place.price >= rows[i - 1].place.price));
  for (const { community } of rows) {
    const near = similarlyPriced(community.slug);
    assert.equal(near.length, 4);
    assert.ok(near.every((x) => x.community.slug !== community.slug));
  }
  for (const [area, guide] of Object.entries(AREA_GUIDES)) {
    assert.ok(areaPlaces(area).length && SEO_TOPICS.some((t) => t.slug === guide), `${area} → ${guide}`);
  }
});

test('sitemap dates are real days, not in the future, and not all the same', () => {
  const days = Object.values(SITEMAPS).flat().map(lastmod);
  for (const d of days) assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(d) && Date.parse(d) < Date.now() + 86_400_000, d);
  assert.ok(new Set(days).size > 3);
  assert.ok(lastmod('/areas/dubai/dubai-marina') >= PRICE_SOURCE.through);
});
