import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { HOME_COPY } from '../data/home-copy.ts';
import { LOCALES } from '../data/i18n.ts';
import { OFFICE_HOURS, SITE } from '../data/site.ts';
import { TRUST_LABELS } from '../data/trust-pages.ts';
import { DEFAULT_JOURNEY } from './journey.ts';
import { cashToClose, ILLUSTRATIVE_RATE } from './math.ts';
import { enhancedOrgSchema } from './seo-schema.ts';

const read = (rel: string) => readFileSync(path.resolve(process.cwd(), rel), 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const SOURCES = walk(path.resolve(process.cwd(), 'src')).filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.test.ts'));

test('the home page has seven sections in every language', () => {
  const home = read('src/components/home/HomeExperience.tsx');
  const inHome = home.match(/<section\b/g)?.length ?? 0;
  const inHero = read('src/components/home/HomeHero.tsx').match(/<section\b/g)?.length ?? 0;
  assert.equal(inHero, 1);
  assert.equal(inHero + inHome, 7, 'a new block belongs on its own page, linked from one of the seven sections');
  // Nothing on the home page may bring a section of its own.
  for (const f of ['src/components/LogoMarquee.tsx', 'src/components/ReviewsMarquee.tsx', 'src/components/ui/feature-section.tsx', 'src/components/ui/timeline.tsx', 'src/app/(ar)/ar/page.tsx']) {
    assert.doesNotMatch(read(f), /<section\b/, `${f} adds a section to the home page`);
  }
  for (const { code } of LOCALES) {
    const c = HOME_COPY[code];
    assert.equal(c.why.items.length, 3, `${code}: three reasons`);
    assert.equal(c.profiles.items.length, 6, `${code}: six profiles`);
    assert.equal(c.process.items.length, 5, `${code}: five stages`);
    assert.equal(c.agents.points.length, 4, `${code}: four promises to agents`);
    assert.ok(c.ui.trademark.length > 40, `${code}: trademark note under the bank logos`);
  }
});

test('Arabic menu, breadcrumb and chat anchors exist on the Arabic home page', () => {
  const page = read('src/app/(ar)/ar/page.tsx');
  const wanted = new Set(SOURCES.flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/\/ar#([a-z]+)/g)].map((m) => m[1])));
  assert.ok(wanted.size >= 4);
  for (const id of wanted) assert.match(page, new RegExp(`id: '${id}'`), `/ar#${id} has no target`);
});

test('opening hours are the same everywhere', () => {
  const hours = `${OFFICE_HOURS.opens}–${OFFICE_HOURS.closes}`;
  assert.ok(SITE.hours.includes(hours) && SITE.responsePromise.includes(hours));
  for (const [locale, t] of Object.entries(TRUST_LABELS)) {
    assert.ok(t.reply.includes(hours), `${locale} footer`);
    assert.ok(t.ctaBody.includes(hours), `${locale} call to action`);
  }
  assert.ok(JSON.stringify(enhancedOrgSchema()).includes(`"opens":"${OFFICE_HOURS.opens}","closes":"${OFFICE_HOURS.closes}"`));
  for (const f of SOURCES) {
    for (const m of readFileSync(f, 'utf8').matchAll(/\b(\d\d:\d\d)\s?(?:–|-|to|à|a|до|إلى)\s?(\d\d:\d\d)\b/g)) {
      assert.equal(`${m[1]}–${m[2]}`, hours, `other opening hours in ${path.relative(process.cwd(), f)}`);
    }
  }
});

test('one illustrative rate, and one cash figure for the same flat', () => {
  assert.equal(DEFAULT_JOURNEY.ratePct, ILLUSTRATIVE_RATE);
  for (const f of SOURCES) assert.doesNotMatch(readFileSync(f, 'utf8'), /\b4[.,]19\b\s?%?(?!\d)/, `old example rate in ${path.relative(process.cwd(), f)}`);
  assert.equal(Math.round(cashToClose({ price: 2_000_000, downPct: 20 }).total), 534_220);
  assert.doesNotMatch(read('src/components/home/HomeExperience.tsx') + read('src/components/home/HeroOfferDesk.tsx'), /bankFeePct/);
});

test('underwriting is the bank’s decision: the site never claims underwriters of its own', () => {
  for (const f of SOURCES) {
    assert.doesNotMatch(
      readFileSync(f, 'utf8'),
      /\bour (?:[\w-]+ ){0,2}underwrit|& underwriters|underwriting desk|Mortgage Underwriter/i,
      `own underwriters claimed in ${path.relative(process.cwd(), f)}`,
    );
  }
});

test('no promise about the rate a client will get: the bank sets it', () => {
  const promise =
    /branch rate|(?:rate|price) or better(?! terms)|beat your bank|سعر الفرع|للتفوق على عرض بنكك|ставки как в отделении|обойти предложение банка|银行柜台相同或更低|超越银行报价|taux de l[’']agence|battre l[’']offre de votre banque|tasa de la sucursal|superar la oferta de tu banco/i;
  for (const f of SOURCES) assert.doesNotMatch(readFileSync(f, 'utf8'), promise, `rate promise in ${path.relative(process.cwd(), f)}`);
});
