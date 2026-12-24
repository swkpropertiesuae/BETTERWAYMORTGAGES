import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { SITE } from '../data/site.ts';
import { ALL_TEAM_MEMBERS, EXECUTIVE_LEADERSHIP, TEAM_SPECIALISTS } from '../data/team.ts';
import { buildOsLeadPayload, createLocalEnquiryReference } from './os-interconnect.ts';

test('SITE keeps only the server-side Betterway OS addresses; there is no OS or portal sign-in link to use by mistake', () => {
  assert.ok(SITE.osUrl);
  assert.ok(SITE.osLeadIntakeUrl.endsWith('/api/v1/intake/leads'));
  for (const gone of ['osPortalUrl', 'osPartnerHubUrl', 'osLoginUrl', 'portalUrl']) assert.ok(!(gone in SITE), gone);
});

test('buildOsLeadPayload normalizes website enquiries, partner RERA metadata, and consultation slots for Betterway OS', () => {
  const payload = buildOsLeadPayload({
    name: 'Zayed Al Mansoori',
    phone: '+971 50 123 4567',
    email: 'zayed@example.ae',
    residency: 'UAE National',
    goal: 'Buy a ready home',
    price: '3,500,000',
    topic: 'Calculator scenario: mortgage-repayment',
    preferredSlot: 'Today 3:00 PM',
    sourcePage: '/calculators/mortgage-repayment',
    agencyName: 'Dubai Prime Realty LLC',
    reraOrn: 'ORN-51517',
    reraBrn: 'BRN-44210',
    partnerRef: 'rera-brn44210',
  });

  assert.equal(payload.contactName, 'Zayed Al Mansoori');
  assert.equal(payload.contactPhone, '+971 50 123 4567');
  assert.equal(payload.propertyPriceAed, 3_500_000);
  assert.equal(payload.preferredSlot, 'Today 3:00 PM');
  assert.equal(payload.agencyName, 'Dubai Prime Realty LLC');
  assert.equal(payload.reraOrn, 'ORN-51517');
  assert.equal(payload.partnerRef, 'rera-brn44210');
  assert.match(createLocalEnquiryReference('Zayed Al Mansoori', '+971501234567'), /^BW-ENQ-/);
});

test('official Betterway leadership (Warda Kapadia & Shabib Siraj) and all 8 eye-level aligned portraits exist and are wired into pages & forms', () => {
  assert.equal(EXECUTIVE_LEADERSHIP[0]?.name, 'Warda Kapadia');
  assert.equal(EXECUTIVE_LEADERSHIP[0]?.role, 'Founder & Managing Director');
  assert.equal(EXECUTIVE_LEADERSHIP[1]?.name, 'Shabib Siraj');
  assert.equal(EXECUTIVE_LEADERSHIP[1]?.role, 'Executive Director');
  assert.match(EXECUTIVE_LEADERSHIP[1]?.bio ?? '', /15\+ years/i);
  assert.match(EXECUTIVE_LEADERSHIP[1]?.bio ?? '', /8\+ years/i);
  assert.equal(TEAM_SPECIALISTS.length, 6);
  assert.equal(ALL_TEAM_MEMBERS.length, 8);
  assert.deepEqual(
    ALL_TEAM_MEMBERS.slice(0, 4).map((m) => m.slug),
    ['warda-kapadia', 'shabib-siraj', 'sayed-mohammad-bashiruddin', 'daniel-xavier'],
  );
  assert.match(ALL_TEAM_MEMBERS[2].summary, /20\+ years/);

  for (const m of ALL_TEAM_MEMBERS) {
    for (const rel of [m.portrait8k, m.portrait, m.portrait1080, m.avatar, m.avatarWebp, `${m.main}-sm.webp`, `${m.main}-lg.webp`]) {
      const full = path.resolve(process.cwd(), 'public', rel.replace(/^\//, ''));
      assert.ok(existsSync(full), `Missing staff portrait asset: ${rel}`);
      assert.ok(statSync(full).size > 5_000, `Staff portrait asset looks empty: ${rel}`);
    }
  }

  const clientSrc = readFileSync(path.resolve(process.cwd(), 'src/components/client.tsx'), 'utf8');
  const underwritersSrc = readFileSync(path.resolve(process.cwd(), 'src/app/(en)/our-underwriters/page.tsx'), 'utf8');
  assert.match(clientSrc, /submitWebsiteLeadToOs/);
  assert.match(clientSrc, /partnerMode/);
  assert.match(clientSrc, /syncedToOs/);
  assert.match(underwritersSrc, /TeamPortfolio/);
});
