import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { osCookieHeader, relayHeaders, relayResponse } from './os-relay.ts';

const req = (headers: Record<string, string>) => new Request('https://betterwaymortgages.com/api/portal/me', { headers });

test('relay forwards only the OS session cookies, never analytics or other site cookies', () => {
  const cookie = osCookieHeader(req({ cookie: '_ga=GA1.1; bw_client_portal_session=abc.def; theme=dark; bw_partner_session=p.q' }));
  assert.equal(cookie, 'bw_client_portal_session=abc.def; bw_partner_session=p.q');
});

test('relay signs the visitor IP and the body so the OS can trust them', () => {
  process.env.BW_INTAKE_HMAC_SECRET = 'relay-secret';
  const body = '{"a":1}';
  const h = relayHeaders(req({ 'cf-connecting-ip': '203.0.113.5', 'user-agent': 'UA' }), body);
  assert.equal(h['x-betterway-client-ip'], '203.0.113.5');
  assert.equal(h['x-betterway-relay-sig'], createHmac('sha256', 'relay-secret').update(`203.0.113.5|${h['x-betterway-relay-ts']}`).digest('hex'));
  assert.equal(h['x-betterway-signature'], `sha256=${createHmac('sha256', 'relay-secret').update(body).digest('hex')}`);
  assert.equal(h['x-betterway-client-ua'], 'UA');
  delete process.env.BW_INTAKE_HMAC_SECRET;
  const unsigned = relayHeaders(req({ 'cf-connecting-ip': '203.0.113.5' }), body);
  assert.equal(unsigned['x-betterway-relay-sig'], undefined);
  assert.equal(unsigned['x-betterway-signature'], undefined);
});

test('relay passes back only session cookies, hides OS errors and never caches', async () => {
  const headers = new Headers();
  headers.append('Set-Cookie', 'bw_client_portal_session=tok; Path=/; HttpOnly; Secure; SameSite=Lax');
  headers.append('Set-Cookie', 'bw_os_session=staff; Path=/; HttpOnly');
  const ok = await relayResponse(new Response('{"ok":true}', { status: 200, headers }));
  assert.deepEqual(ok.headers.getSetCookie(), ['bw_client_portal_session=tok; Path=/; HttpOnly; Secure; SameSite=Lax']);
  assert.equal(ok.headers.get('cache-control'), 'no-store');
  const down = await relayResponse(new Response('<html>Bad gateway</html>', { status: 503 }));
  assert.equal(down.status, 502);
  assert.match((await down.json()).error, /not reachable/);
});

test('relayResponse passes through a 204 without a body', async () => {
  const res = await relayResponse(new Response(null, { status: 204 }));
  assert.equal(res.status, 204);
  assert.equal(await res.text(), '');
});
