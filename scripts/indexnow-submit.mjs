#!/usr/bin/env node
// Tells Bing, Yandex, Seznam and Naver (through IndexNow) which pages changed. Google does not take these notices; it
// reads the sitemaps. .github/workflows/indexnow.yml runs this after every update of the live site.
// Usage: node scripts/indexnow-submit.mjs [--days 1] [--all] [--dry-run] [https://betterwaymortgages.ae]
const args = process.argv.slice(2);
const days = args.includes('--days') ? Number(args[args.indexOf('--days') + 1]) : 1;
const site = (args.find((a) => a.startsWith('http')) ?? 'https://betterwaymortgages.ae').replace(/\/$/, '');
const since = args.includes('--all') ? '' : new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);

const get = async (path) => {
  const r = await fetch(site + path, { signal: AbortSignal.timeout(20_000) });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return (await r.text()).trim();
};
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ url: m[1], day: m[2] }));

const key = await get('/indexnow-key.txt');
const maps = locs(await get('/sitemap.xml')).filter((m) => m.day >= since);
const pages = (await Promise.all(maps.map((m) => get(new URL(m.url).pathname)))).flatMap(locs).filter((p) => p.day >= since);
if (!pages.length) {
  console.log(`No page changed since ${since}. Nothing sent.`);
} else if (args.includes('--dry-run')) {
  console.log(`Would send ${pages.length} pages changed since ${since || 'the start'}, for example ${pages[0].url}`);
} else {
  const { host, origin } = new URL(pages[0].url);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `${origin}/indexnow-key.txt`, urlList: pages.map((p) => p.url) }),
    signal: AbortSignal.timeout(20_000),
  });
  console.log(`Sent ${pages.length} pages changed since ${since || 'the start'}: HTTP ${res.status} ${(await res.text()).slice(0, 500)}`);
  if (!res.ok) process.exitCode = 1;
}
