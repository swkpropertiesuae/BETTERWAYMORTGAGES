import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { HUB } from '../data/hub-links.ts';
import { EXT_I18N } from '../data/i18n-extended.ts';
import { NAV } from '../data/nav.ts';
import { SITE } from '../data/site.ts';
import { withPartnerCode } from './attribution.ts';
import { POST as sendChat } from '../app/api/os/live-chat/route.ts';
import { POST as pollChat } from '../app/api/os/live-chat/poll/route.ts';

test('Apply and Sign in open the Betterway Hub, and nothing on the site links to the old forms', () => {
  assert.equal(HUB.clientApply, 'https://hub.betterwaymortgages.ae/?for=client&do=apply');
  assert.equal(HUB.partnerSignIn, 'https://hub.betterwaymortgages.ae/?for=partner&do=signin');
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.test.ts'));
  for (const f of files) {
    const code = readFileSync(path.join('src', f), 'utf8');
    assert.doesNotMatch(code, /['"`}]\/(portal|partners)\/(login|dashboard)\b/, `${f} links to a page that moved to the Hub`);
    assert.doesNotMatch(code, /href[=:] ?['"]\/(apply|partners\/register)['"](?! ?\}\])/, `${f}: an Apply button must open the Hub`);
  }
});

test('no page links to Betterway OS or a portal address, and BetterCore opens the Hub', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.tsx') || /(^|\/)(data\/(nav|i18n[^/]*|hub-links)|lib\/(feeds|lead-client)|aeo-knowledge\.json\/route)\.ts$/.test(f));
  assert.ok(files.length > 50 && files.some((f) => f.endsWith('aeo-knowledge.json/route.ts')));
  for (const f of files) {
    const code = readFileSync(path.join('src', f), 'utf8');
    assert.doesNotMatch(code, /SITE\.os[A-Z]|\b(os|portal)\.betterwaymortgages\./, `${f} links to Betterway OS; use HUB from hub-links.ts`);
    assert.doesNotMatch(code, /href[=:] ?['"]\/edge['"]|', '\/edge'\]/, `${f}: BetterCore must open the Hub`);
  }
  const menu = NAV.flatMap((n) => n.cols ?? []).flatMap((c) => c.links);
  assert.equal(menu.find((l) => l.label.startsWith('BetterCore'))?.href, HUB.home);
  assert.equal(HUB.home, 'https://hub.betterwaymortgages.ae/');
});

test('old addresses lead to the Hub, with the partner or invite code', async () => {
  const { default: nextConfig } = await import(pathToFileURL(path.resolve('next.config.mjs')).href);
  const all = (await nextConfig.redirects()) as { source: string; destination: string; permanent: boolean; has?: { key?: string }[] }[];
  const to = (source: string) => all.find((r) => r.source === source);
  assert.equal(to('/portal/:page(login|dashboard)')?.destination, HUB.clientSignIn);
  assert.equal(to('/partners/:page(login|dashboard)')?.destination, HUB.partnerSignIn);
  assert.equal(to('/apply')?.destination, HUB.clientApply);
  assert.equal(to('/apply')?.has?.[0]?.key, 'ref');
  assert.equal(to('/partners/register')?.destination, HUB.partnerApply);
  assert.equal(to('/partners/register')?.has?.[0]?.key, 'invite');
  // Not permanent: browsers remember permanent ones for ever.
  assert.ok(all.filter((r) => r.destination.startsWith(SITE.hubUrl)).every((r) => r.permanent === false));
});

test('a partner keeps the referral when the visitor applies later', () => {
  assert.equal(withPartnerCode(HUB.clientApply, 'bwp-0042'), `${HUB.clientApply}&ref=BWP-0042`);
  assert.equal(withPartnerCode(HUB.clientApply, 'newsletter'), HUB.clientApply);
  assert.equal(withPartnerCode(HUB.partnerSignIn, 'BWP-0042'), HUB.partnerSignIn);
  assert.equal(withPartnerCode('https://example.com/?for=client', 'BWP-0042'), 'https://example.com/?for=client');
});

test('live chat: signed to Betterway OS, answers come back, and "sent" is only said when the team has the message', async () => {
  const realFetch = globalThis.fetch;
  const secret = process.env.BW_INTAKE_HMAC_SECRET;
  process.env.BW_INTAKE_HMAC_SECRET = 'chat-secret';
  const calls: { url: string; init: RequestInit }[] = [];
  let answer = () => Response.json({ ok: true, messageId: 7, referenceCode: null }, { status: 201 });
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url: String(url), init });
    return answer();
  }) as typeof fetch;
  const sessionId = '3f0b6a4e-1c1d-4b52-9d3a-8f1f1f7a2b10';
  const ask = (handler: (r: Request) => Promise<Response>, body: unknown, origin = SITE.url) =>
    handler(new Request(`${SITE.url}/api/os/live-chat`, { method: 'POST', headers: { origin, host: new URL(SITE.url).host, 'content-type': 'application/json' }, body: JSON.stringify(body) }));
  try {
    const ok = await ask(sendChat, { sessionId, message: 'Hello <b>there</b>', phone: '+971501234567', page: '/rates', locale: 'en' });
    assert.equal(ok.status, 200);
    const sent = calls[0];
    assert.ok(sent.url.endsWith('/api/v1/live-chat/messages'));
    assert.equal((sent.init.headers as Record<string, string>)['x-betterway-signature'], `sha256=${createHmac('sha256', 'chat-secret').update(String(sent.init.body)).digest('hex')}`);
    assert.deepEqual(JSON.parse(String(sent.init.body)), { sessionId, message: 'Hello bthere/b', contactPhone: '+971501234567', page: '/rates', locale: 'en' });

    answer = () => Response.json({ ok: true, messages: [{ id: 9, from: 'team', author: 'Omar', body: 'Good morning', at: '2026-12-01T08:00:00Z' }] });
    const poll = await ask(pollChat, { sessionId, after: 7 });
    assert.equal((await poll.json()).messages[0].body, 'Good morning');
    assert.deepEqual(JSON.parse(String(calls[1].init.body)), { sessionId, after: 7 });
    assert.equal(poll.headers.get('cache-control'), 'no-store');

    answer = () => Response.json({ error: 'internal detail' }, { status: 500 });
    const down = await ask(sendChat, { sessionId, message: 'Hello' });
    assert.equal(down.status, 502);
    assert.doesNotMatch(await down.text(), /internal detail/);

    const before = calls.length;
    assert.equal((await ask(sendChat, { sessionId: 'bw_short', message: 'Hello' })).status, 400, 'a short key could be guessed');
    assert.equal((await ask(sendChat, { sessionId, message: '   ' })).status, 400);
    assert.equal((await ask(sendChat, { sessionId, message: 'Hello' }, 'https://evil.example')).status, 403);
    assert.equal(calls.length, before, 'refused requests never reach Betterway OS');
  } finally {
    globalThis.fetch = realFetch;
    if (secret === undefined) delete process.env.BW_INTAKE_HMAC_SECRET;
    else process.env.BW_INTAKE_HMAC_SECRET = secret;
  }
});

test('the chat speaks every language of the site', () => {
  for (const [code, ui] of Object.entries(EXT_I18N)) {
    for (const [key, text] of Object.entries(ui.liveChat)) assert.ok(text.length > 0, `${code}.${key}`);
    assert.doesNotMatch(JSON.stringify(ui.liveChat), /Betterway OS|DBR|DLD/, `${code}: no internal words for visitors`);
  }
});
