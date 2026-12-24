// Keeps <title> and meta description inside the lengths Google shows in full
// (about 60 and 160 characters), so search results are not cut off mid-word.
// The layouts add a brand suffix through their title template; these helpers
// account for it.

type TitleInput = string | { absolute: string } | null | undefined;
type TitleOutput = string | { absolute: string } | undefined;

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;

const ARABIC = /[؀-ۿ]/;
const EN_SUFFIX = ' | Betterway Mortgages';
const EN_SHORT_SUFFIX = ' | Betterway';
const AR_SUFFIX = ' | بيترواي للتمويل العقاري';
const AR_SHORT_SUFFIX = ' | بيترواي';

// Hand-written short titles for headings that are too long to trim automatically.
// The page heading (H1) keeps the full wording; only <title> changes.
const SHORT_TITLES: Record<string, string> = {
  '52 Free UAE Mortgage PDF Guides, DLD Checklists & Neglected Policy Playbooks': '52 Free UAE Mortgage PDF Guides & DLD Checklists',
  'Al Etihad Credit Bureau (AECB) Score & UAE Mortgage Pre-Approval': 'AECB Credit Score & UAE Mortgage Pre-Approval',
  'CBUAE 50% Debt Burden Ratio (DBR) Explained for UAE Borrowers': 'UAE 50% Debt Burden Ratio (DBR) Explained',
  'Downtown Dubai & Burj Khalifa District Mortgage Financing Guide': 'Downtown Dubai Mortgage Guide',
  'Dubai Hills Estate Villa & Apartment Mortgage Financing Guide': 'Dubai Hills Estate Mortgage Guide',
  'Dubai Land Department (DLD) Trustee Office Transfer Day Step-by-Step': 'DLD Trustee Office Transfer Day, Step by Step',
  'Dubai Mortgage for Brazilian and Latin American Non-Residents': 'Dubai Mortgage for Latin American Non-Residents',
  'Dubai Villa Mortgage Down Payment & AED 5M LTV Threshold Explained': 'Dubai Villa Mortgage Down Payment & AED 5M LTV',
  'Foreign Currency & Down-Payment Transfer Planning for Overseas Buyers': 'Down-Payment Transfers for Overseas Buyers',
  'JVC (Jumeirah Village Circle) First-Time Buyer Mortgage Guide': 'JVC First-Time Buyer Mortgage Guide',
  'Private Client, Conveyancing & Commercial Property Advisory Desk': 'Private Client & Commercial Property Advisory',
  'RERA Form F (MOU) Valuation Shortfall Protection Clause Guide': 'Form F (MOU) Valuation Shortfall Clause Guide',
  'UAE 24-Bank Mortgage Lender Directory, EIBOR Revert & Floor Guide': 'UAE Mortgage Lenders, EIBOR Revert & Floor Rates',
  'UAE Mortgage Products & Non-Resident Country Documentation Guides': 'UAE Mortgage Products & Non-Resident Guides',
  'Wills & Estate Planning Considerations for Mortgaged UAE Property': 'Wills & Estate Planning for Mortgaged UAE Property',
};

// Successively shorter versions: drop trailing parentheses, then trailing
// " — …", " | …" and ": …" parts.
function shorterVersions(title: string): string[] {
  const out: string[] = [];
  let cur = title.trim();
  for (;;) {
    const next = cur
      .replace(/\s*\([^()]*\)\s*$/, '')
      .replace(/\s+(—|–|\||:)\s+(?!.*\s(—|–|\||:)\s).*$/, '')
      .replace(/:\s+(?!.*:\s).*$/, '')
      .trim();
    if (!next || next === cur) break;
    out.push(next);
    cur = next;
  }
  return out;
}

export function fitTitle(input: TitleInput): TitleOutput {
  if (input == null) return undefined;
  const absolute = typeof input === 'object';
  const raw = (absolute ? input.absolute : input).trim();
  const title = SHORT_TITLES[raw] ?? raw;
  const arabic = ARABIC.test(title);
  const full = arabic ? AR_SUFFIX : EN_SUFFIX;
  const short = arabic ? AR_SHORT_SUFFIX : EN_SHORT_SUFFIX;

  if (absolute) {
    if (title.length <= TITLE_MAX) return { absolute: title };
    for (const c of shorterVersions(title)) if (c.length <= TITLE_MAX) return { absolute: c };
    return input;
  }

  for (const c of [title, ...shorterVersions(title)].map((v) => SHORT_TITLES[v] ?? v)) {
    if (c.length + full.length <= TITLE_MAX) return c;
    if (c.length + short.length <= TITLE_MAX) return { absolute: c + short };
    if (c.length <= TITLE_MAX) return { absolute: c };
  }
  const versions = shorterVersions(title);
  return { absolute: versions.length ? versions[versions.length - 1] : title };
}

export function fitDescription(input: string | null | undefined): string | undefined {
  if (input == null) return undefined;
  const text = input.replace(/\s+/g, ' ').trim();
  if (text.length <= DESCRIPTION_MAX) return text;
  // Prefer ending on a whole sentence of reasonable length.
  const head = text.slice(0, DESCRIPTION_MAX);
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '));
  if (sentenceEnd >= 90) return head.slice(0, sentenceEnd + 1);
  if (/[.!?]$/.test(head) && head.length >= 90) return head;
  const cut = text.slice(0, DESCRIPTION_MAX - 1);
  const space = cut.lastIndexOf(' ');
  return cut.slice(0, space > 100 ? space : cut.length).replace(/[\s,;:—–-]+$/, '') + '…';
}

// Open Graph for one page. Next.js replaces (does not merge) the layout's
// openGraph when a page sets its own, so this repeats the shared defaults and
// points og:url at the page's canonical address instead of the home page.
//
// The picture shown when a link is shared: one per section, by the first part of the path. Sections not
// listed get the home card. The files are rendered by scripts/media/og-cards.mjs.
const OG_CARDS: Record<string, string> = {
  ar: 'ar', ru: 'ru', zh: 'zh', fr: 'fr', es: 'es',
  rates: 'rates', mortgages: 'mortgages', areas: 'areas', handover: 'handover', contact: 'contact', 'hot-offers': 'offers',
  calculators: 'calculators', affordability: 'calculators', tools: 'calculators',
  insights: 'guides', guides: 'guides', downloads: 'guides',
  apply: 'apply', 'get-started': 'apply',
  'about-us': 'about', 'our-underwriters': 'about', reviews: 'about', careers: 'about',
  services: 'services', concierge: 'services', advisory: 'services',
};

export function ogImage(path: string, alt = 'Betterway Mortgages') {
  return { url: `/og/${OG_CARDS[path.split('/')[1]] ?? 'home'}.jpg`, width: 1200, height: 630, type: 'image/jpeg', alt };
}

export const CLIENT_PORTAL_OG_IMAGE = {
  url: '/brand/og-client-portal.jpg?v=20261221',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'Betterway Mortgages — Private Client Portal · Single-Case Privacy',
};

export const PARTNER_HUB_OG_IMAGE = {
  url: '/brand/og-partner-hub.jpg?v=20261221',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'BetterHub — Betterway Mortgages B2B Partner Portal',
};

type OgImageDescriptor = { url: string; width: number; height: number; alt: string; type?: string };

export function pageOg(
  title: TitleOutput | string,
  description: string | undefined,
  canonical: string,
  image: OgImageDescriptor = ogImage(canonical),
) {
  const plain = typeof title === 'string' ? title : title?.absolute;
  const arabic = canonical === '/ar' || canonical.startsWith('/ar/');
  return {
    type: 'website' as const,
    siteName: 'Betterway Mortgages',
    url: canonical,
    title: plain,
    description,
    images: [image],
    locale: arabic ? 'ar_AE' : 'en_AE',
  };
}

export function pageTwitter(
  title: TitleOutput | string,
  description: string | undefined,
  image: OgImageDescriptor,
) {
  const plain = typeof title === 'string' ? title : title?.absolute;
  return {
    card: 'summary_large_image' as const,
    title: plain,
    description,
    images: [image.url],
  };
}

// hreflang: Google needs every language version to list itself and the others,
// plus an x-default (the English page) for visitors whose language isn't listed.
const LANG_PREFIX: [string, string][] = [['/ar', 'ar-AE'], ['/ru', 'ru'], ['/zh', 'zh-Hans'], ['/fr', 'fr'], ['/es', 'es']];

export function hreflang(canonical: string, languages: Record<string, string> = {}): Record<string, string> {
  const self = LANG_PREFIX.find(([p]) => canonical === p || canonical.startsWith(p + '/'))?.[1] ?? 'en-AE';
  const out: Record<string, string> = { ...languages, [self]: canonical };
  if (!out['x-default'] && out['en-AE']) out['x-default'] = out['en-AE'];
  return out;
}
