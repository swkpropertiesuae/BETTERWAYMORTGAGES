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

import { hreflang, pageOg } from '@/lib/seo-meta';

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
