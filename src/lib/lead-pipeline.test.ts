import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { isCampaignTouch, parseTouch } from './attribution.ts';
import { metaPhone } from './lead-forwarding.ts';
import { SITE } from '../data/site.ts';

const src = (rel: string) => readFileSync(path.resolve(process.cwd(), rel), 'utf8');

test('parseTouch captures UTM tags and ad click IDs, ignores same-site referrers', () => {
  const t = parseTouch(
    'https://betterwaymortgages.com/mortgages/first-time-buyer?utm_source=google&utm_medium=cpc&utm_campaign=dubai-fth&gclid=abc123&x=1',
    'https://betterwaymortgages.com/',
  );
  assert.equal(t.params.utm_source, 'google');
  assert.equal(t.params.gclid, 'abc123');
  assert.equal((t.params as Record<string, string>).x, undefined);
  assert.equal(t.referrer, '');
  assert.ok(isCampaignTouch(t));
  const direct = parseTouch('https://betterwaymortgages.com/rates', '');
  assert.equal(isCampaignTouch(direct), false);
  assert.equal(parseTouch('https://betterwaymortgages.com/', 'https://www.google.com/').referrer, 'https://www.google.com/');
});

test('metaPhone normalises UAE numbers before hashing', () => {
  assert.equal(metaPhone('+971 55 155 4680'), '971551554680');
  assert.equal(metaPhone('055 155 4680'), '971551554680');
  assert.equal(metaPhone('00971551554680'), '971551554680');
});

test('every website lead form posts through sendLeadToOs (OS intake + attribution + conversions)', () => {
  for (const f of [
    'src/components/HotOffersPopup.tsx',
    'src/components/ecosystem/PreApprovalWizard.tsx',
    'src/components/ecosystem/PropertyMatchmakerModal.tsx',
  ]) {
    const s = src(f);
    assert.match(s, /sendLeadToOs\(/, f);
    assert.doesNotMatch(s, /fetch\('\/api\/os\/leads'/, `${f} bypasses the shared lead client`);
  }
  assert.match(src('src/components/client.tsx'), /from '@\/lib\/lead-client'/);
  const route = src('src/app/api/os/leads/route.ts');
  for (const field of ['attribution', 'sourcePage', 'formId', 'eventId', 'partnerRef', 'reraOrn', 'propertyValue', 'preferredSlot']) {
    assert.match(route, new RegExp(field), `lead route drops ${field}`);
  }
});

test('info and support e-mails are published in both footers', () => {
  assert.equal(SITE.infoEmail, 'info@betterwaymortgages.com');
  assert.equal(SITE.supportEmail, 'support@betterwaymortgages.com');
  for (const f of ['src/components/FooterClient.tsx', 'src/app/(ar)/layout.tsx']) {
    assert.match(src(f), /SITE\.infoEmail/, f);
    assert.match(src(f), /SITE\.supportEmail/, f);
  }
});

test('careers expression of interest posts to Betterway OS without counting as an ad conversion', () => {
  const page = src('src/app/(en)/careers/page.tsx');
  assert.match(page, /<CareersInterest roles=\{ROLES\}/);
  assert.doesNotMatch(page, /mailto:/, 'careers page should not fall back to a bare mailto link');
  const form = src('src/components/CareersInterest.tsx');
  assert.match(form, /sendLeadToOs\(/);
  assert.match(form, /'careers-interest'/);
  assert.match(form, /conversion: false/);
});
