// Single source of truth for corporate details and statutory CBUAE / DLD mortgage rules.

// The site answers on both domains; SITE_URL picks the canonical one (links, sitemap, structured data).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://betterwaymortgages.ae';

const OS_BASE_URL = process.env.NEXT_PUBLIC_OS_URL || 'https://os.betterwaymortgages.ae';

/** Opening hours, Monday to Saturday, Gulf time. The one source for every page, language and the schema; Google shows the same. */
export const OFFICE_HOURS = { opens: '09:25', closes: '18:30' } as const;
const HOURS = `${OFFICE_HOURS.opens}–${OFFICE_HOURS.closes}`;

/** Proves to IndexNow (Bing, Yandex, Seznam, Naver) that a notice comes from this site. Public by design: it is served at /indexnow-key.txt. */
export const INDEXNOW_KEY = 'a5fad9cbb1112bb662db96d76fec0403';

export const SITE = {
  name: 'Betterway Mortgages',
  legalName: 'Betterway Mortgage Broker L.L.C',
  url: SITE_URL,
  /** Every domain the website is served on. Email stays on betterwaymortgages.com. */
  domains: ['betterwaymortgages.ae', 'betterwaymortgages.com'],
  /** Server-side only (leads, live chat, CMS). Links for visitors come from hub-links.ts. */
  osUrl: OS_BASE_URL,
  osLeadIntakeUrl: `${OS_BASE_URL}/api/v1/intake/leads`,
  hubUrl: 'https://hub.betterwaymortgages.ae',
  /** Main line: calls and WhatsApp. */
  phone: '+971 55 155 4680',
  phoneHref: 'tel:+971551554680',
  whatsapp: '971551554680',
  /** Additional advisory lines, shown wherever the main number appears. */
  altPhones: [
    { display: '+971 58 585 7900', href: 'tel:+971585857900', name: 'Warda Kapadia' },
  ],
  /** General enquiries — shown in the footer with support. */
  infoEmail: 'info@betterwaymortgages.com',
  /** New mortgage cases and advisor contact (lead replies, schema customer-service point). */
  email: 'contact@betterwaymortgages.com',
  /** Existing clients: documents, application status, portal access. */
  supportEmail: 'support@betterwaymortgages.com',
  licence: '1193921',
  /** Response promise shown beside every WhatsApp and email contact point. */
  responsePromise: `We reply within 30 minutes, Mon–Sat ${HOURS} GST`,
  hours: `Mon–Sat ${HOURS} GST`,
  asOfISO: '2026-11-23',
} as const;

/** Dubai Department of Economy and Tourism (DET) trade licence, as published on the DET register. */
export const LICENCE = {
  number: '1193921',
  dul: 'CC5804',
  authority: 'Department of Economy and Tourism (DET), Dubai',
  activity: 'Mortgage Broker',
  type: 'Commercial',
  legalForm: 'Limited Liability Company – Single Owner (LLC-SO)',
  issued: '2023-06-01',
  expires: '2027-05-31',
} as const;

/**
 * The one way the site states its age: the firm dates from its DET licence. Years of experience belong to
 * people ("15+ years of in-house banking" is the Executive Director's), never to the firm. Profiles off the site
 * (Google, LinkedIn, directories) should say the same.
 */
export const LICENSED_SINCE = Number(LICENCE.issued.slice(0, 4));

export const ADDRESS = {
  street: 'Gulf Tower, Oud Metha',
  locality: 'Dubai',
  region: 'Dubai',
  country: 'AE',
  oneLine: 'Gulf Tower, Oud Metha, Dubai, UAE',
} as const;

/** Google Business Profile (same link as GOOGLE_REVIEWS_URL in reviews.ts). */
export const GOOGLE_PROFILE_URL = 'https://share.google/2VwPgTFD48FP9PwUo';

export const SOCIALS = [
  { name: 'LinkedIn', href: 'https://ae.linkedin.com/company/betterway-mortgages' },
  { name: 'Instagram', href: 'https://www.instagram.com/betterwaymortgage_/' },
  { name: 'Facebook', href: 'https://www.facebook.com/betterwaymortgage/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@betterway_mortgage' },
] as const;

/** Every public profile we own, for schema.org sameAs. */
export const SAME_AS = [
  GOOGLE_PROFILE_URL,
  ...SOCIALS.map((s) => s.href),
  'https://www.instagram.com/betterwaymortgage/',
  'https://www.signalhire.com/companies/betterway-mortgages',
] as const;

export const waLink = (text = 'Hi Betterway, I would like to discuss my UAE mortgage options.', number: string = SITE.whatsapp) =>
  number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : `mailto:${SITE.email}?subject=Mortgage%20enquiry&body=${encodeURIComponent(text)}`;

/** Statutory CBUAE caps & directory counts (no unverified bank rates or market volume claims). */
export const BENCH = {
  maxDbrPct: 50,
  expatFirstHomeLtv: 80,
  nationalFirstHomeLtv: 85,
  maxTenureYears: 25,
  bankCount: 24,
} as const;

/** CBUAE LTV caps (Mortgage Loan Regulations). */
export const LTV_RULES = [
  { profile: 'UAE National — first home up to AED 5M', ltv: '85%', down: '15%' },
  { profile: 'UAE National — first home above AED 5M', ltv: '75%', down: '25%' },
  { profile: 'Expat resident — first home up to AED 5M', ltv: '80%', down: '20%' },
  { profile: 'Expat resident — first home above AED 5M', ltv: '70%', down: '30%' },
  { profile: 'Second or investment property', ltv: '60–65%', down: '35–40%' },
  { profile: 'Non-resident applicant', ltv: 'Lender policy', down: 'Lender policy' },
  { profile: 'Off-plan under construction', ltv: '50%', down: '50%' },
];

export const RULES = [
  { k: 'Maximum Debt Burden Ratio', v: '50% of gross monthly income across all debt obligations' },
  { k: 'Credit card limits in DBR', v: 'Assessed as a monthly liability per individual lender credit policy' },
  { k: 'Maximum mortgage tenure', v: 'Up to 25 years, subject to lender age-at-maturity limits' },
  { k: 'Early settlement fee cap', v: '1% of outstanding balance or AED 10,000, whichever is lower (+5% VAT)' },
  { k: 'Down payment source', v: 'Must come from own funds; cannot be financed by a UAE personal loan' },
  { k: 'Dubai Land Department fees', v: '4% transfer fee + AED 580 title deed; 0.25% mortgage registration + AED 290' },
];

export const DISCLOSURE_SHORT =
  'Planning estimates based on user inputs and statutory rules—not binding bank offers. Lenders confirm eligibility and pricing in writing.';

export const DISCLOSURE_FULL =
  'Published EIBOR fixings display their official CBUAE source date. Calculators model user-selected assumptions alongside published CBUAE and land-registry rules for planning purposes only and do not constitute a mortgage offer or financial advice. Confirm current interest/profit rates, revert margins, floor clauses, bank fees, insurance requirements and any broker remuneration in writing before applying. Lending and valuation decisions rest solely with the licensed financial institution.';
