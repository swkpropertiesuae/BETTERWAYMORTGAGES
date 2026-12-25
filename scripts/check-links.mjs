// Verifies every internal href in out/**/*.html resolves to an exported file, and that script files have plain names
// (see plainName in next.config.mjs). Usage: node scripts/check-links.mjs
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
const out = path.resolve('.next/server/app');
const assets = path.resolve('public');
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = path.join(d, f); statSync(p).isDirectory() ? (f !== '_next' && walk(p)) : p.endsWith('.html') && files.push(p); });
walk(out);
const ok = (href) => {
  const p = decodeURIComponent(href.split(/[?#]/)[0]).replace(/\/$/, '') || '/';
  if (p === '/') return true;
  if (existsSync(path.join(assets,p)) && statSync(path.join(assets,p)).isFile()) return true;
  return [p, `${p}.html`, `${p}/index.html`, `${p}.body`].some((c) => existsSync(path.join(out, c)) && statSync(path.join(out, c)).isFile());
};
const bad = new Map();
for (const f of files) {
  for (const m of readFileSync(f, 'utf8').matchAll(/href="(\/[^"]*)"/g)) {
    if (m[1].startsWith('/_next')) continue;
    if (!ok(m[1])) bad.set(m[1], path.relative(out, f));
  }
}
console.log(`${files.length} pages scanned, ${bad.size} broken internal links`);
for (const [h, f] of bad) console.log(`  ${h}  (first seen in ${f})`);
const odd = readdirSync('.next/static', { recursive: true, withFileTypes: true }).filter((e) => e.isFile())
  .map((e) => path.relative('.next/static', path.join(e.parentPath, e.name)).split(path.sep).join('/')).filter((f) => /[^A-Za-z0-9._/-]/.test(f));
console.log(`${odd.length} script or style files with a name some networks would rewrite`);
for (const f of odd.slice(0, 5)) console.log(`  ${f}`);
process.exit(bad.size || odd.length ? 1 : 0);
