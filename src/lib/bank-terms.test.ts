import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BANKS } from '../data/banks.ts';
import { BANK_TERMS, NO_TERMS, PAIR_ADVICE } from '../data/bank-terms.ts';
import { COMPARISONS } from '../data/compare.ts';
import { COMPARED, costPlace, PUBLISHED, setUpCost, setUpFee, shortTerm, similar, termsOf } from './bank-terms.ts';

test('every bank either has published terms or a stated reason why not, never both', () => {
  for (const b of BANKS) assert.equal(Boolean(termsOf(b.key)) !== Boolean(NO_TERMS[b.key]), true, b.key);
  assert.equal(BANK_TERMS.length + Object.keys(NO_TERMS).length, BANKS.length);
});

test('every set of terms names the bank’s own document', () => {
  const hosts: Record<string, string> = {
    hsbc: 'hsbc.ae', adib: 'adib.ae', dib: 'dib.ae', mashreq: 'mashreq.com', cbd: 'cbd.ae', nbf: 'nbf.ae', cbi: 'cbiuae.com', 'al-hilal': 'alhilalbank.ae', rakbank: 'rakbank.ae',
    rakislamic: 'rakbank.ae', adcb: 'adcb.com', fab: 'bankfab.com', ajman: 'ajmanbank.ae', 'arab-bank': 'arabbank.ae', 'bank-of-baroda': 'bankofbarodauae.ae',
  };
  for (const t of BANK_TERMS) {
    assert.ok(t.sources.length, t.key);
    for (const s of t.sources) {
      assert.ok(new URL(s.url).hostname.endsWith(hosts[t.key]), `${t.key}: ${s.url}`);
      if (s.dated) assert.match(s.dated, /^20\d\d-(0[1-9]|1[0-2])$/);
    }
  }
});

test('no interest rate, margin or EIBOR spread is published with the terms', () => {
  const src = readFileSync('src/data/bank-terms.ts', 'utf8');
  assert.doesNotMatch(src, /EIBOR\s*\+|% ?(p\.a|per annum)|\b(rates?|profit rates?) (from|starting|of) \d/i);
});

test('set-up costs follow each bank’s own fee, minimum and cap', () => {
  assert.equal(setUpCost(termsOf('hsbc')!), 15_750 + 2_625);
  assert.equal(setUpFee(termsOf('hsbc')!, 400_000), 5_250);
  assert.equal(setUpFee(termsOf('adcb')!), 11_812.5);
  assert.equal(setUpFee(termsOf('adcb')!, 10_000_000), 52_500);
  assert.equal(setUpFee(termsOf('adib')!), 31_500);
  assert.equal(setUpCost(termsOf('dib')!), null);
  assert.equal(setUpCost(termsOf('fab')!), null);
});

test('short lines read as the bank wrote them, and a gap stays a gap', () => {
  assert.equal(shortTerm(termsOf('mashreq')!, 'abroad'), 'Yes, up to 65%');
  assert.equal(shortTerm(termsOf('nbf')!, 'abroad'), 'Residents only');
  assert.equal(shortTerm(termsOf('al-hilal')!, 'income'), null);
  assert.equal(shortTerm(termsOf('nbf')!, 'loan'), 'AED 100,000 to AED 20 million');
  assert.equal(shortTerm(termsOf('fab')!, 'extra'), 'Charged at 1.05%');
  assert.equal(shortTerm(termsOf('fab')!, 'cost'), 'AED 15,750 plus valuation');
  // Limits for any loan are not the cost of the example loan.
  assert.equal(shortTerm(termsOf('dib')!, 'fee'), 'AED 5,250 to 105,000');
  assert.equal(shortTerm(termsOf('dib')!, 'cost'), null);
  for (const t of BANK_TERMS) for (const k of ['income', 'loan', 'age', 'abroad', 'offPlan', 'fee', 'approval', 'extra'] as const) assert.doesNotMatch(shortTerm(t, k, 'ar') ?? '', /[A-Za-z]{2}/, `${t.key} ${k}`);
});

test('comparisons leave out brands of another bank and pages that may mean homes abroad', () => {
  const keys = COMPARED.map((t) => t.key);
  assert.equal(keys.includes('rakislamic'), false);
  assert.equal(keys.includes('bank-of-baroda'), false);
  assert.equal(similar('rakislamic').some((t) => t.key === 'rakbank'), false);
  assert.equal(similar('dib').filter((t) => ['adib', 'ajman', 'al-hilal'].includes(t.key)).length, 3);
  assert.match(costPlace(termsOf('adcb')!)!, /lowest of the/);
  assert.deepEqual([...PUBLISHED.income], [10_000, 15_000, 8]);
  assert.ok(PUBLISHED.cost[0] < 15_000 && PUBLISHED.cost[1] < 20_000);
  assert.equal(PUBLISHED.cost[2], 10);
});

test('a page about two banks has advice exactly when both publish their terms', () => {
  for (const c of COMPARISONS.filter((x) => x.kind === 'banks')) {
    const both = Boolean(termsOf(c.a!) && termsOf(c.b!));
    assert.equal(c.slug in PAIR_ADVICE, both, c.slug);
    if (both) assert.ok(PAIR_ADVICE[c.slug].a.length === 3 && PAIR_ADVICE[c.slug].b.length === 3);
  }
});
