import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROUTES, HUBS } from '@/lib/routes';

const known = new Set([...ROUTES.map((r) => r.path), ...HUBS]);
const hasPage = (p: string) => known.has(p) || existsSync(path.resolve(process.cwd(), `src/app/(en)${p}/page.tsx`));

const load = async () =>
  (await import(pathToFileURL(path.resolve(process.cwd(), 'next.config.mjs')).href)) as {
    LEGACY_REDIRECTS: [string, string][];
    default: { redirects: () => Promise<{ source: string; destination: string; permanent: boolean }[]> };
  };

test('every old .com path lands on a page that exists', async () => {
  const { LEGACY_REDIRECTS } = await load();
  for (const [source, destination] of LEGACY_REDIRECTS) {
    assert.ok(hasPage(destination.split('#')[0]), `${source} -> ${destination}: no such page`);
  }
});

test('no legacy redirect hides a live page', async () => {
  const { LEGACY_REDIRECTS } = await load();
  for (const [source] of LEGACY_REDIRECTS) assert.ok(!hasPage(source), `${source} is a live page; redirecting it would hide it`);
});

test('legacy redirects are permanent (301/308) so search engines move the ranking', async () => {
  const cfg = (await load()).default;
  const all = await cfg.redirects();
  assert.ok(all.find((r) => r.source === '/calculator')?.permanent);
  // The Hub redirects are temporary on purpose (see hub-and-chat.test.ts); everything inside the site is permanent.
  assert.ok(all.filter((r) => r.destination.startsWith('/')).every((r) => r.permanent));
});
