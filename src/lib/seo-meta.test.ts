import test from 'node:test';
import assert from 'node:assert/strict';
import { fitTitle, fitDescription } from '@/lib/seo-meta';

const len = (t: ReturnType<typeof fitTitle>, suffix = ' | Betterway Mortgages') =>
  typeof t === 'string' ? t.length + suffix.length : (t?.absolute.length ?? 0);

test('short titles keep the brand template', () => {
  assert.equal(fitTitle('Mortgage Rates Today'), 'Mortgage Rates Today');
});

test('long titles drop their subtitle and fit in 60', () => {
  const t = fitTitle('Emirates NBD vs First Abu Dhabi Bank (FAB) Mortgage Guide — UAE Mortgage Structure Comparison');
  assert.ok(len(t) <= 60, JSON.stringify(t));
  assert.match(JSON.stringify(t), /Emirates NBD vs First Abu Dhabi Bank/);
});

test('absolute titles are shortened without a suffix', () => {
  const t = fitTitle({ absolute: 'BetterCore — UAE Mortgage Operating Infrastructure | Betterway Mortgages' });
  assert.deepEqual(t, { absolute: 'BetterCore — UAE Mortgage Operating Infrastructure' });
});

test('arabic titles use the arabic suffix budget', () => {
  const t = fitTitle('أسعار الرهن العقاري اليوم');
  assert.equal(t, 'أسعار الرهن العقاري اليوم');
});

test('descriptions end on a sentence or word within 160', () => {
  const d = fitDescription('Independent Dubai & UAE mortgage advisory comparing 24 licensed conventional & Islamic banks in 6 languages and live currencies. CBUAE EIBOR tracker, 50% DBR check, 4% DLD calculator, and 1-on-1 advisory.')!;
  assert.ok(d.length <= 160);
  assert.ok(d.endsWith('.'));
  const e = fitDescription('word '.repeat(60))!;
  assert.ok(e.length <= 160 && e.endsWith('…'));
});

import { existsSync, statSync } from 'node:fs';
import { CLIENT_PORTAL_OG_IMAGE, PARTNER_HUB_OG_IMAGE, hreflang, ogImage, pageOg, pageTwitter } from '@/lib/seo-meta';

test('hreflang lists the page itself and an English x-default', () => {
  assert.deepEqual(hreflang('/rates/fab', { 'ar-AE': '/ar/rates/fab' }), {
    'ar-AE': '/ar/rates/fab', 'en-AE': '/rates/fab', 'x-default': '/rates/fab',
  });
  assert.deepEqual(hreflang('/ar/rates/fab', { 'en-AE': '/rates/fab' }), {
    'en-AE': '/rates/fab', 'ar-AE': '/ar/rates/fab', 'x-default': '/rates/fab',
  });
});

test('pageOg points og:url at the page, not the home page', () => {
  const og = pageOg({ absolute: 'Rates | Betterway' }, 'd', '/rates');
  assert.equal(og.url, '/rates');
  assert.equal(og.title, 'Rates | Betterway');
  assert.equal(pageOg('x', undefined, '/ar/rates').locale, 'ar_AE');
});

test('portal and partner hub OG helpers attach 1200x630 JPEG preview cards', () => {
  const portalOg = pageOg('Client Portal', 'Track your mortgage', '/portal', CLIENT_PORTAL_OG_IMAGE);
  assert.equal(portalOg.url, '/portal');
  assert.equal(portalOg.images[0].width, 1200);
  assert.equal(portalOg.images[0].height, 630);
  assert.match(portalOg.images[0].url, /\/brand\/og-client-portal\.jpg/);

  const hubTw = pageTwitter('BetterHub', 'Partner portal', PARTNER_HUB_OG_IMAGE);
  assert.equal(hubTw.card, 'summary_large_image');
  assert.match(hubTw.images[0], /\/brand\/og-partner-hub\.jpg/);
});

test('every section has its own share picture on disk, small enough for WhatsApp', () => {
  assert.equal(pageOg('x', 'd', '/rates/fab').images[0].url, '/og/rates.jpg');
  assert.equal(pageOg('x', 'd', '/ar/rates/fab').images[0].url, '/og/ar.jpg');
  for (const path of ['/', '/edge']) assert.equal(ogImage(path).url, '/og/home.jpg');
  for (const path of ['/', '/ar', '/ru', '/zh', '/fr', '/es', '/rates', '/mortgages', '/areas', '/handover', '/contact', '/hot-offers', '/calculators', '/insights', '/apply', '/about-us', '/services']) {
    const file = `public${ogImage(path).url}`;
    assert.ok(existsSync(file), file);
    assert.ok(statSync(file).size < 300_000, `${file} is over 300 KB`);
  }
});
