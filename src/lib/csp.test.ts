import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const loadCsp = async (env: Record<string, string>) => {
  const saved = { ...process.env };
  Object.assign(process.env, { NODE_ENV: 'production' }, env);
  try {
    const url = pathToFileURL(path.resolve(process.cwd(), 'next.config.mjs')).href + `?t=${Math.random()}`;
    const cfg = (await import(url)).default;
    const headers = (await cfg.headers())[0].headers as { key: string; value: string }[];
    return headers.find((h) => h.key === 'Content-Security-Policy')!.value;
  } finally {
    process.env = saved;
  }
};

test('CSP allows a marketing pixel only when its ID is configured', async () => {
  const bare = await loadCsp({});
  assert.doesNotMatch(bare, /connect\.facebook\.net|analytics\.tiktok\.com|snap\.licdn\.com|clarity\.ms/);
  assert.match(bare, /object-src 'none'/);
  assert.match(bare, /frame-ancestors 'self'/);

  const meta = await loadCsp({ NEXT_PUBLIC_META_PIXEL_ID: '123', NEXT_PUBLIC_CLARITY_ID: 'abc' });
  assert.match(meta, /script-src[^;]*https:\/\/connect\.facebook\.net/);
  assert.match(meta, /connect-src[^;]*https:\/\/www\.facebook\.com/);
  assert.match(meta, /script-src[^;]*https:\/\/www\.clarity\.ms/);
  assert.doesNotMatch(meta, /analytics\.tiktok\.com/);
});
