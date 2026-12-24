// Renders the 1200x630 pictures shown when a link is shared (WhatsApp, Facebook, LinkedIn, X).
// Usage: node scripts/media/og-cards.mjs [folder for the Betterway Hub cards]
// OG_CJK_CSS=<path to @fontsource/noto-sans-sc/700.css> is needed only where no Chinese font is installed.
import { createRequire } from 'node:module';
import { mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'); // globally installed in the dev container

const root = path.resolve(import.meta.dirname, '../..');
const file = (p) => pathToFileURL(path.resolve(root, p)).href;
const SITE_OUT = path.join(root, 'public/og');
const HUB_OUT = process.argv[2] && path.resolve(process.argv[2]);

const MOTTO = 'Certainty, not promises.';
const SITE = 'betterwaymortgages.ae';
const HUB = 'hub.betterwaymortgages.ae';
// [name, photo, line 1, line 2 (gold), small line, { motto, url, lang, hub }]
const CARDS = [
  ['home', 'hero-burj-twilight', 'Make UAE banks', 'compete for you.', 'One senior adviser, from first check to keys.'],
  ['rates', 'hero-downtown-night', '24 UAE banks.', 'One application.', 'Conventional and Islamic home finance, compared for you.'],
  ['calculators', 'hero-marina-sunset', 'Know your numbers', 'before you view.', 'Monthly payment, borrowing limit and cash to close.'],
  ['areas', 'hero-marina-golden', 'Find your community.', 'Plan the mortgage.', 'Mortgage guides for freehold communities across the UAE.'],
  ['handover', 'hero-skyline-reflection', 'Handover coming?', 'Plan the mortgage first.', 'Off-plan handover guides by developer and project.'],
  ['mortgages', 'hero-morning-02', 'A mortgage that', 'fits your case.', 'Residents, non-residents, self-employed and Islamic finance.'],
  ['guides', 'hero-museum-night', 'UAE mortgage rules,', 'made clear.', 'Guides, checklists and insights for UAE buyers.'],
  ['apply', 'hero-burj-twilight', 'Apply online in', 'about 5 minutes.', 'Upload your documents once and follow every step.'],
  ['about', 'hero-harbour-night', 'One senior adviser,', 'first check to keys.', 'Independent mortgage broker in Dubai.'],
  ['contact', 'hero-downtown-night', 'Talk to a', 'mortgage adviser.', 'Call, WhatsApp or book a time that suits you.'],
  ['offers', 'hero-marina-sunset', 'Priority UAE', 'mortgage offers.', 'Ask our Dubai advisory desk what fits your case.'],
  ['services', 'hero-harbour-night', 'Everything around', 'your mortgage.', 'Valuation, conveyancing, insurance and property advisory.'],
  ['ar', 'hero-burj-twilight', 'اجعل بنوك الإمارات', 'تتنافس من أجلك.', '', { motto: 'يقين، لا وعود.', lang: 'ar' }],
  ['ru', 'hero-burj-twilight', 'Пусть банки ОАЭ', 'борются за вас.', '', { motto: 'Уверенность, а не обещания.', lang: 'ru' }],
  ['zh', 'hero-burj-twilight', '让阿联酋的银行', '为您竞争。', '', { motto: '确定的结果，而非承诺。', lang: 'zh' }],
  ['fr', 'hero-burj-twilight', 'Que les banques', 'rivalisent pour vous.', '', { motto: 'Des certitudes, pas des promesses.', lang: 'fr' }],
  ['es', 'hero-burj-twilight', 'Que los bancos', 'compitan por usted.', '', { motto: 'Certeza, no promesas.', lang: 'es' }],
  // Betterway Hub (separate repository): the wording is the headline each visitor sees on the Hub itself.
  ['share-hub', 'hero-downtown-night', 'One door for clients', 'and partners.', 'Apply, sign in and follow every step.', { hub: 1, motto: 'Betterway Hub', url: HUB }],
  ['share-client', 'hero-burj-twilight', 'Your mortgage, from first', 'question to the keys.', 'One application, many banks. Every step on your screen.', { hub: 1, motto: 'Betterway Hub', url: HUB }],
  ['share-partner', 'hero-harbour-night', 'Send us your client.', 'Follow the case.', 'For real estate agents, agencies and introducers.', { hub: 1, motto: 'Betterway Hub · Partners', url: HUB }],
  ['share-os', 'hero-downtown-night', 'Make UAE banks', 'compete for you.', 'One senior adviser, from first check to keys.', { hub: 1 }],
];

const html = ([, photo, a, b, sub, { motto = MOTTO, url = SITE, lang = 'en' } = {}]) => `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><meta charset="utf-8">
${['@fontsource-variable/bricolage-grotesque/index.css', '@fontsource-variable/inter/index.css', '@fontsource/instrument-serif/400-italic.css', '@fontsource/ibm-plex-sans-arabic/700.css', '@fontsource/ibm-plex-sans-arabic/500.css'].map((f) => `<link rel="stylesheet" href="${file(`node_modules/${f}`)}">`).join('')}
${process.env.OG_CJK_CSS ? `<link rel="stylesheet" href="${pathToFileURL(process.env.OG_CJK_CSS).href}">` : ''}
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#070e1a;color:#fff;font-family:'Inter Variable','IBM Plex Sans Arabic','Noto Sans SC',sans-serif}
.photo,.fade{position:absolute;inset:0}
.photo{background:url("${file(`public/images/${photo}-2048.webp`)}") center/cover}
.fade{background:linear-gradient(${lang === 'ar' ? 270 : 90}deg,rgba(7,14,26,.95) 0%,rgba(7,14,26,.86) 42%,rgba(7,14,26,.3) 74%,rgba(7,14,26,.12) 100%),linear-gradient(0deg,rgba(7,14,26,.75),transparent 34%)}
main{position:absolute;inset:56px 64px;display:flex;flex-direction:column}
img{height:84px;align-self:flex-start}
.motto{margin-top:auto;font:italic 400 40px 'Instrument Serif','Noto Sans SC',serif;color:#f1d57e}
h1{margin-top:12px;font:700 78px/1.08 'Bricolage Grotesque Variable','IBM Plex Sans Arabic','Noto Sans SC',sans-serif;letter-spacing:-.02em;white-space:nowrap}
h1 span{display:block;color:#f5d06f}
p{margin-top:20px;font-size:28px;color:rgba(255,255,255,.88)}
footer{margin-top:auto;padding-top:20px;border-top:1px solid rgba(215,177,88,.45);display:flex;justify-content:space-between;font-size:24px;font-weight:600}
footer b{color:#f1d57e;font-weight:600}
:lang(ar) .motto{font:500 34px 'IBM Plex Sans Arabic'} :lang(ar) h1{letter-spacing:0;line-height:1.3}
:lang(zh) .motto{font:700 32px 'Noto Sans SC'} :lang(zh) h1{letter-spacing:0;line-height:1.2} :lang(ru) .motto{font:italic 500 32px 'Inter Variable'}
</style><div class="photo"></div><div class="fade"></div>
<main><img src="${file('public/brand/logo-horizontal-dark.svg')}" alt=""><div class="motto">${motto}</div><h1>${a}<span>${b}</span></h1>${sub ? `<p>${sub}</p>` : ''}
<footer><b dir="ltr">${url}</b><span dir="ltr">DET 1193921 · Dubai</span></footer></main></html>`;

mkdirSync(SITE_OUT, { recursive: true });
if (HUB_OUT) mkdirSync(HUB_OUT, { recursive: true });
const queue = CARDS.filter((c) => HUB_OUT || !c[5]?.hub);
const browser = await chromium.launch();
await Promise.all(Array.from({ length: 4 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (let card; (card = queue.shift()); ) {
    const [name, , , , , opts] = card;
    const src = path.join(SITE_OUT, `.${name}.html`); // on disk, so the page may load local fonts and photos
    writeFileSync(src, html(card));
    await page.goto(pathToFileURL(src).href);
    await page.evaluate(() => document.fonts.ready);
    const wide = await page.evaluate(() => [...document.querySelectorAll('h1,p,.motto')].some((e) => e.scrollWidth > 1072));
    if (wide) throw new Error(`${name}: text is wider than the card`);
    const out = path.join(opts?.hub ? HUB_OUT : SITE_OUT, `${name}.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 82 });
    rmSync(src);
    console.log(name, `${Math.round(statSync(out).size / 1024)} KB`);
  }
}));
await browser.close();
