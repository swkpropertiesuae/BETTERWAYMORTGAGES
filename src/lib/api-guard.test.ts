import test from 'node:test';
import assert from 'node:assert/strict';
import { clientIp, createRateLimiter, isAllowedOrigin, tooLarge } from './api-guard.ts';

const req = (headers: Record<string, string>, url = 'https://betterwaymortgages.com/api/os/leads') =>
  new Request(url, { method: 'POST', headers });

test('api-guard: rate limiter blocks after max hits and resets after the window', () => {
  const check = createRateLimiter(2, 1000);
  assert.equal(check('1.1.1.1', 0), true);
  assert.equal(check('1.1.1.1', 10), true);
  assert.equal(check('1.1.1.1', 20), false);
  assert.equal(check('2.2.2.2', 20), true);
  assert.equal(check('1.1.1.1', 1001), true);
});

test('api-guard: foreign origins are refused, own site and same-host previews allowed', () => {
  assert.equal(isAllowedOrigin(req({ origin: 'https://evil.example' })), false);
  assert.equal(isAllowedOrigin(req({ origin: 'https://other-app.vercel.app' })), false);
  assert.equal(isAllowedOrigin(req({ origin: 'https://betterwaymortgages.com' })), true);
  assert.equal(isAllowedOrigin(req({ origin: 'https://bw-preview.vercel.app' }, 'https://bw-preview.vercel.app/api/os/leads')), true);
  assert.equal(isAllowedOrigin(req({})), true);
  assert.equal(isAllowedOrigin(req({ origin: 'null' })), false);
});

test('api-guard: client IP prefers Vercel-set headers over spoofable x-forwarded-for', () => {
  assert.equal(clientIp(req({ 'x-forwarded-for': '6.6.6.6', 'x-real-ip': '9.9.9.9' })), '9.9.9.9');
  assert.equal(clientIp(req({ 'x-forwarded-for': '6.6.6.6' })), '6.6.6.6');
  assert.equal(tooLarge(req({ 'content-length': '20000' }), 16384), true);
});
