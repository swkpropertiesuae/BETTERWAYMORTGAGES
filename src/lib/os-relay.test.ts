import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { relayHeaders } from './os-relay.ts';

const req = (headers: Record<string, string>) => new Request('https://betterwaymortgages.com/api/os/leads', { headers });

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

test('the visitor\u2019s cookies are never sent to Betterway OS', () => {
  assert.equal(relayHeaders(req({ cookie: '_ga=GA1.1; anything=1' })).cookie, undefined);
});
