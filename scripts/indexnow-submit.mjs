#!/usr/bin/env node
// Push every URL in the live sitemaps to IndexNow (Bing, Yandex, Seznam, Naver) after a deploy.
// Usage: INDEXNOW_KEY=<same key as production> node scripts/indexnow-submit.mjs [https://betterwaymortgages.com]
const site = (process.argv[2] || 'https://betterwaymortgages.com').replace(/\/$/, '');
const key = process.env.INDEXNOW_KEY;
if (!key) {
  console.error('Set INDEXNOW_KEY (must match the key served at /indexnow-key.txt).');
  process.exit(1);
}

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const get = async (u) => {
  const r = await fetch(u);
  if (!r.ok) throw new Error(`${u} → HTTP ${r.status}`);
  return r.text();
};

const index = await get(`${site}/sitemap.xml`);
const urls = [];
for (const sm of locs(index)) urls.push(...locs(await get(sm)));
const host = new URL(site).host;

for (let i = 0; i < urls.length; i += 10_000) {
  const batch = urls.slice(i, i + 10_000);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `${site}/indexnow-key.txt`, urlList: batch }),
  });
  console.log(`IndexNow: submitted ${batch.length} URLs → HTTP ${res.status}`);
}
