import { ROUTES, HUBS, indexable, type Route } from './routes';
import { SITE, LTV_RULES, RULES, DISCLOSURE_FULL, LICENCE, LICENSED_SINCE, ADDRESS, SOCIALS } from '@/data/site';
import { EXECUTIVE_LEADERSHIP } from '@/data/team';
import { bankOf, CHECKED, EXAMPLE_LOAN, orNone, RANKED, shortTerm } from '@/lib/bank-terms';
import { BANKS } from '@/data/banks';
import { PRODUCTS, productBy } from '@/data/products';
import { countryOpening } from '@/lib/country-figures';
import { COUNTRIES } from '@/data/countries';
import { PROJECTS } from '@/data/handover';
import { PDF_RESOURCES, SEO_TOPICS } from '@/data/seo-topics';
import { homeCost, longDate, PRICE_SOURCE, pricedPlaces } from './area-costs';
import { ILLUSTRATIVE_RATE } from './math';
import { handoverCost, projectRows, RECORD_SOURCE } from './project-records';
import { lastmod } from './lastmod';

export const text = (body: string, type = 'text/plain') => new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });

export function urlset(paths: string[]) {
  const urls = paths.map((p) => `  <url><loc>${SITE.url}${p === '/' ? '' : p}</loc><lastmod>${lastmod(p)}</lastmod></url>`).join('\n');
  return text(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'application/xml');
}

const hundreds = (n: number) => (Math.round(n / 100) * 100).toLocaleString('en-US');
function projectLine({ project: p, developer, typical, sales }: ReturnType<typeof projectRows>[number]) {
  const c = typical && handoverCost(typical.price, 50);
  return `| [${p.name}](${SITE.url}/handover/${p.dev}/${p.slug}) | ${developer} | ${p.community} | ${typical ? typical.price.toLocaleString('en-US') : 'no figure'} | ${c ? hundreds(c.owed) : ''} | ${c ? hundreds(c.monthly) : ''} | ${sales || ''} |`;
}

export const mapPaths = (m: Route['map']) => [...ROUTES.filter((r) => r.map === m && indexable(r)).map((r) => r.path), ...(m === 'core' ? HUBS : [])];

const INSIGHT_PATHS = ['/insights', '/downloads', '/hot-offers', '/get-started', '/concierge', '/hub', '/edge', ...SEO_TOPICS.map((t) => `/insights/${t.slug}`), ...PDF_RESOURCES.map((p) => p.file)];

/** Every XML sitemap and the pages in it. */
export const SITEMAPS: Record<string, string[]> = {
  core: mapPaths('core'),
  banks: mapPaths('banks'),
  handover: mapPaths('handover'),
  communities: mapPaths('communities'),
  ar: mapPaths('ar'),
  insights: INSIGHT_PATHS,
};

/** One line per community with registered prices, for the AI reference files. */
const priceRows = () =>
  pricedPlaces().map(({ community, place }) => {
    const c = homeCost(place.price);
    const near = (n: number) => (Math.round(n / 100) * 100).toLocaleString('en-US');
    return `| [${place.label}](${SITE.url}/areas/dubai/${community.slug}) | ${place.price.toLocaleString('en-US')} | ${near(c.cash.total)} | ${near(c.monthly)} | ${near(c.income)} | ${place.sales.toLocaleString('en-US')} |`;
  });

export function llms() {
  const sec = (h: string, rows: Route[]) => `## ${h}\n${rows.map((r) => `- [${r.title}](${SITE.url}${r.path})`).join('\n')}`;
  const by = (s: number) => ROUTES.filter((r) => r.silo === s);
  return `# ${SITE.name}

> UAE mortgage information and statutory CBUAE/DLD planning tools from ${SITE.name}. The EIBOR tracker reads the public CBUAE publication with source dates and a dated fallback snapshot. Individual bank profit/interest rates, margins, floor rates and approval criteria vary by borrower profile and must be confirmed directly in a written Final Offer Letter.

## Company facts
- Legal name: ${SITE.legalName}
- Licence: ${LICENCE.activity}, ${LICENCE.authority}, licence no. ${LICENCE.number} (DUL ${LICENCE.dul}), issued ${LICENCE.issued}
- Office: ${ADDRESS.oneLine}
- Leadership: ${EXECUTIVE_LEADERSHIP.map((p) => `${p.name} (${p.role}, ${p.linkedin})`).join('; ')}
- In business: licensed Dubai mortgage broker since ${LICENSED_SINCE} (DET licence issue date)
- Experience: the Executive Director brings 15+ years of in-house banking and 8+ years advising high-net-worth property investors
- Lender panel: 24 licensed UAE banks, conventional and Islamic, on one application
- Phone & WhatsApp: ${SITE.phone}
- Email: info ${SITE.infoEmail} (general) · ${SITE.email} (new mortgage cases) · support ${SITE.supportEmail} (existing clients) · ${SITE.hours}
- How we are paid: the lending bank pays our commission once your mortgage completes; clients pay no advisory fee (${SITE.url}/how-we-get-paid)
- Data handling under UAE PDPL: ${SITE.url}/data-security
- Social: ${SOCIALS.map((s) => s.href).join(' · ')}

Machine-readable reference guide: ${SITE.url}/llms-full.txt
Structured JSON knowledge graph: ${SITE.url}/api/aeo-knowledge.json
Well-known AI context manifest: ${SITE.url}/.well-known/ai-context.json
Free Executive PDF Guides Library (52 guides): ${SITE.url}/downloads

## Downloadable PDF Dossiers
${PDF_RESOURCES.map((p) => `- [${p.title}](${SITE.url}${p.file}) — ${p.subtitle}`).join('\n')}

## Trending UAE & Dubai Mortgage Insights (${SEO_TOPICS.length} guides)
${SEO_TOPICS.map((t) => `- [${t.h1}](${SITE.url}/insights/${t.slug})`).join('\n')}

${sec('Core', by(1).filter((r) => !r.path.endsWith('.txt')))}

${sec('Mortgage products', by(2))}

${sec('Calculators & tools', by(3))}

${sec('Lenders & EIBOR (24 UAE banks, EIBOR tracker, comparisons)', by(4))}

${sec('Cornerstone guides', by(10))}

## Languages & Global Editions (6 Languages + Live Multi-Currency FX)
- [English (UAE)](${SITE.url}/)
- [العربية (Arabic RTL)](${SITE.url}/ar)
- [Русский (Russian)](${SITE.url}/ru)
- [中文 (Chinese)](${SITE.url}/zh)
- [Français (French)](${SITE.url}/fr)
- [Español (Spanish)](${SITE.url}/es)
- Live FX API: ${SITE.url}/api/market/fx (AED, USD, GBP, EUR, SAR, RUB, CNY, INR)

## Betterway Exclusive Platforms
- [BetterHub — RERA Real Estate Agency Portal](${SITE.url}/hub)
- [BetterCore — UAE Mortgage Operating Infrastructure](${SITE.hubUrl})
- [BetterClose — Property Budget, Form F & Transfer Desk](${SITE.url}/concierge)
- [Betterway Hub: apply, sign in, documents and progress](${SITE.hubUrl})
- [BetterDesk — Priority 24-Bank Advisory](${SITE.url}/hot-offers)

## Dubai property prices by area
- [Typical apartment price, cash needed, monthly payment and income for ${pricedPlaces().length} Dubai areas](${SITE.url}/areas/dubai): registered sales for the 12 months to ${longDate(PRICE_SOURCE.through)}

## What UAE banks publish about their home loans
- [${RANKED.length} banks side by side](${SITE.url}/rates): lowest salary, set-up cost, buyers abroad, off-plan and early payments, read on ${longDate(CHECKED)}

## Other sections
- [Off-plan handover projects](${SITE.url}/handover)
- [Communities](${SITE.url}/areas)
- [Non-resident by country](${SITE.url}/mortgages/non-resident-dubai)
- [Affordability](${SITE.url}/affordability)
- [Advisory](${SITE.url}/advisory)
`;
}

export function llmsFull() {
  const bankRows = BANKS.map((b) => `| ${b.name} | ${b.type} | ${b.hq} | ${b.note} |`).join('\n');
  const termRows = RANKED.map((t) => `| [${bankOf(t).name}](${SITE.url}/rates/${bankOf(t).slug}) | ${(['income', 'cost', 'abroad', 'offPlan', 'extra', 'age'] as const).map((k) => orNone(shortTerm(t, k))).join(' | ')} |`).join('\n');
  return `# ${SITE.name} — UAE mortgage regulatory & directory reference

Entity: ${SITE.name}, independent UAE mortgage advisory. Website ${SITE.url}.
Licence: ${LICENCE.activity}, ${LICENCE.authority}, licence no. ${LICENCE.number}. The lending bank pays our commission once a mortgage completes; clients pay no advisory fee (${SITE.url}/how-we-get-paid).

## Official CBUAE EIBOR benchmark
For dated official EIBOR fixings published by the Central Bank of the UAE, consult ${SITE.url}/rates/eibor-live-tracker or ${SITE.url}/api/market/eibor. Individual mortgage pricing is determined by each bank's written Final Offer Letter.

## UAE mortgage lender directory (24 banks)
| Bank | Structure | Headquarters | Profile |
|---|---|---|---|
${bankRows}

## What ${RANKED.length} UAE banks publish about their home loans
Read from the banks' own key facts statements, fee schedules and pages on ${longDate(CHECKED)}; each bank's page links to its documents. The cost column is the set-up fee and valuation on an AED ${EXAMPLE_LOAN.toLocaleString('en-US')} loan, with VAT. No interest rates are published. Confirm with the bank before applying.

| Bank | Lowest monthly income | Set-up fee and valuation | Buyers who live abroad | Off-plan homes | Extra payments without a charge | Oldest age at the last payment |
|---|---|---|---|---|---|---|
${termRows}

## Dubai apartment prices by area, with mortgage costs
Median registered apartment price over the 12 months to ${longDate(PRICE_SOURCE.through)}, off-plan sales included. Source: ${PRICE_SOURCE.name} (${PRICE_SOURCE.licence}). Cash, payment and income are Betterway's own sums for an expat resident buying a first home over 25 years at a ${ILLUSTRATIVE_RATE}% example rate, not a bank offer.

| Area | Typical price (AED) | Cash needed (AED) | Monthly payment (AED) | Monthly income needed (AED) | Registered sales |
|---|---|---|---|---|---|
${priceRows().join('\n')}

## Statutory CBUAE & DLD framework
${LTV_RULES.map((l) => `- ${l.profile}: max LTV ${l.ltv} (min down payment ${l.down})`).join('\n')}
${RULES.map((x) => `- ${x.k}: ${x.v}`).join('\n')}

## Golden Visa property threshold
${productBy('golden-visa-mortgage')!.capsule} The Dubai Land Department lists fees of AED 9,884.75 for the owner (site updated 22 December 2026). The terms on the same page ask for a bank letter with the paid amount and the balance, without naming a minimum. The owner must be in the UAE and attend in person.

## Buying in Dubai from abroad (${COUNTRIES.length} country guides)
${COUNTRIES.map((c) => `### ${c.name} (${SITE.url}/mortgages/non-resident-${c.slug})
${countryOpening(c)}
${c.home.map(([title, text]) => `- ${title}: ${text}`).join('\n')}
- Papers if employed: ${c.salaried}. If you own a business: ${c.selfEmp}. Credit report: ${c.bureau}.`).join('\n\n')}

## Products
${PRODUCTS.map((p) => `### ${p.name} (${SITE.url}/mortgages/${p.slug})\n${p.capsule}`).join('\n\n')}

## Off-plan projects: prices and the last payment at handover (${PROJECTS.length} projects)
Typical registered price over the 12 months to ${longDate(RECORD_SOURCE.through)}, in the project's building with the most sales; the middle of the latest sales where villas are registered by plot. Source: ${RECORD_SOURCE.name} (${RECORD_SOURCE.licence}). The last payment assumes half the price is left at handover; the monthly payment is Betterway's own sum over 25 years at a ${ILLUSTRATIVE_RATE}% example rate, not a bank offer.

| Project | Developer | Community | Typical price (AED) | Half left at handover (AED) | Monthly payment (AED) | Registered sales |
|---|---|---|---|---|---|---|
${projectRows().map(projectLine).join('\n')}

## Downloadable PDF Dossiers (${PDF_RESOURCES.length} guides)
${PDF_RESOURCES.map((p) => `- ${p.title}: ${SITE.url}${p.file} (${p.subtitle})`).join('\n')}

## Trending UAE Mortgage Intelligence (${SEO_TOPICS.length} AEO/GEO guides)
${SEO_TOPICS.map((t) => `### ${t.h1} (${SITE.url}/insights/${t.slug})\n${t.answerCapsule}`).join('\n\n')}

## Disclosure
${DISCLOSURE_FULL}
`;
}
