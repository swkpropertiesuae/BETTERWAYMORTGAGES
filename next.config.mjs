/** Institutional UAE mortgage advisory platform with live CBUAE EIBOR feed, Betterway OS lead intake proxy, and hardened security headers. */
// The OS origin follows the same env var the site uses for its OS links (src/data/site.ts).
const OS_ORIGIN = new URL(process.env.NEXT_PUBLIC_OS_URL || 'https://os.betterwaymortgages.ae').origin;

// Marketing pixels: each one's hosts join the policy only when its ID is configured, so the
// CSP never allows a third party the site is not actually using.
const env = process.env;
const PIXELS = [
  [env.NEXT_PUBLIC_GOOGLE_ADS_ID, ['https://www.googleadservices.com', 'https://googleads.g.doubleclick.net', 'https://www.google.com'], ['https://www.googleadservices.com', 'https://googleads.g.doubleclick.net', 'https://www.google.com', 'https://www.google.ae']],
  [env.NEXT_PUBLIC_META_PIXEL_ID, ['https://connect.facebook.net'], ['https://www.facebook.com']],
  [env.NEXT_PUBLIC_TIKTOK_PIXEL_ID, ['https://analytics.tiktok.com'], ['https://analytics.tiktok.com']],
  [env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID, ['https://snap.licdn.com'], ['https://px.ads.linkedin.com']],
  [env.NEXT_PUBLIC_SNAP_PIXEL_ID, ['https://sc-static.net'], ['https://tr.snapchat.com']],
  [env.NEXT_PUBLIC_BING_UET_ID, ['https://bat.bing.com'], ['https://bat.bing.com']],
  [env.NEXT_PUBLIC_CLARITY_ID, ['https://www.clarity.ms', 'https://*.clarity.ms'], ['https://*.clarity.ms', 'https://c.bing.com']],
].filter(([id]) => Boolean(id));
const uniq = (list) => [...new Set(list)].join(' ');
const PIXEL_SCRIPTS = uniq(PIXELS.flatMap(([, scripts]) => scripts));
const PIXEL_BEACONS = uniq(PIXELS.flatMap(([, , beacons]) => beacons));

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com ${PIXEL_SCRIPTS}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://www.google-analytics.com https://www.googletagmanager.com ${PIXEL_BEACONS}`,
  "font-src 'self' data:",
  `connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com ${OS_ORIGIN} ${PIXEL_BEACONS}`,
  "media-src 'self'",
  "frame-src 'self' https://www.openstreetmap.org https://www.google.com https://maps.google.com https://www.googletagmanager.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  'upgrade-insecure-requests',
  `form-action 'self' ${OS_ORIGIN}`,
]
  .map((d) => d.replace(/\s+/g, ' ').trim())
  .join('; ');

// betterwaymortgages.com (the old site) now 301s to betterwaymortgages.ae at Cloudflare, keeping the path.
// These are the old site's URLs, and the obvious ones people type, sent to the page that replaced them so the
// backlinks and indexed pages they carry land on a real page instead of a 404.
export const LEGACY_REDIRECTS = [
  ['/calculator', '/calculators/mortgage-calculator'],
  ['/mortgage-calculator', '/calculators/mortgage-calculator'],
  ['/emi-calculator', '/calculators/mortgage-calculator'],
  ['/home-loan-calculator', '/calculators/mortgage-calculator'],
  ['/about', '/about-us'],
  ['/who-we-are', '/about-us'],
  ['/our-story', '/about-us'],
  ['/team', '/our-underwriters'],
  ['/our-team', '/our-underwriters'],
  ['/meet-the-team', '/our-underwriters'],
  ['/contact-us', '/contact'],
  ['/get-in-touch', '/contact'],
  ['/blog', '/insights'],
  ['/blogs', '/insights'],
  ['/news', '/insights'],
  ['/faq', '/guides'],
  ['/faqs', '/guides'],
  ['/privacy', '/privacy-and-cbuae-disclosure'],
  ['/privacy-policy', '/privacy-and-cbuae-disclosure'],
  ['/terms', '/privacy-and-cbuae-disclosure'],
  ['/terms-and-conditions', '/privacy-and-cbuae-disclosure'],
  ['/home', '/'],
  ['/index.php', '/'],
  ['/apply-now', '/get-started'],
  ['/eligibility', '/get-started'],
  ['/pre-approval', '/get-started'],
  ['/non-resident-mortgage', '/mortgages/non-resident-dubai'],
  ['/non-resident-mortgages', '/mortgages/non-resident-dubai'],
  ['/self-employed-mortgage', '/mortgages/self-employed'],
  ['/self-employed-mortgages', '/mortgages/self-employed'],
  ['/off-plan-mortgage', '/handover/dubai-off-plan-handover-mortgage-guide'],
  ['/handover-mortgage', '/handover/dubai-off-plan-handover-mortgage-guide'],
  ['/islamic-mortgage', '/mortgages/islamic-home-finance'],
  ['/islamic-finance', '/mortgages/islamic-home-finance'],
  ['/refinance', '/mortgages/mortgage-buyout-refinance'],
  ['/buyout', '/mortgages/mortgage-buyout-refinance'],
  ['/commercial-mortgage', '/advisory/commercial-property-finance'],
  // Project pages that stood under the wrong developer until December 2026.
  ['/handover/emaar/armani-beach-residences', '/handover/arada/armani-beach-residences'],
  ['/handover/emaar/town-square-aria-fia-savannah', '/handover/nshama/town-square-aria-fia-savannah'],
  ['/handover/meraas/jebel-ali-village-townhouses', '/handover/nakheel/jebel-ali-village-townhouses'],
  ['/handover/nakheel/ghaf-woods-serra-cilia', '/handover/majid-al-futtaim/ghaf-woods-serra-cilia'],
  ['/handover/aldar/acres-villas-dubailand', '/handover/meraas/acres-villas-dubailand'],
  ['/handover/dubai-south/sun-city-dubailand', '/handover/damac/sun-city-dubailand'],
  ['/handover/nikki-beach/nikki-beach-residences-al-marjan', '/handover/aldar/nikki-beach-residences-al-marjan'],
  ['/handover/select-group/one-river-point-business-bay', '/handover/ellington/one-river-point-business-bay'],
  ['/handover/omniyat/karl-lagerfeld-villas-meydan', '/handover/taraf/karl-lagerfeld-villas-meydan'],
  ['/handover/lum1nar/lum1nar-vistara-jvc', '/handover/object-1/v1stara-house-lum1nar-towers'],
];

// Clients and partners sign in and apply in the Betterway Hub. Query values such as ?ref= and ?invite= are passed on.
const HUB = 'https://hub.betterwaymortgages.ae/';
const HUB_REDIRECTS = [
  { source: '/portal', destination: `${HUB}?for=client` },
  { source: '/portal/:page(login|dashboard)', destination: `${HUB}?for=client&do=signin` },
  { source: '/partners/:page(login|dashboard)', destination: `${HUB}?for=partner&do=signin` },
  // Links partners and members sent out earlier.
  { source: '/apply', has: [{ type: 'query', key: 'ref' }], destination: `${HUB}?for=client&do=apply` },
  { source: '/partners/register', has: [{ type: 'query', key: 'invite' }], destination: `${HUB}?for=partner&do=apply` },
].map((r) => ({ ...r, permanent: false }));

// Script files are named after their folder, e.g. app/(en)/mortgages/[slug]/page. Some office networks rewrite the
// brackets in an address to %28 and %29; Cloudflare then redirects to the bracketed address, for ever, and the page
// ends in "Application error". Plain names cannot be rewritten: app/_en_/mortgages/-slug-/page.
const plainName = (name) => name.replace(/[()]/g, '_').replace(/[[\]]/g, '-').replace(/[^A-Za-z0-9._/-]/g, '_');

export default {
  webpack(config, { isServer, dev }) {
    if (!isServer && !dev) {
      const { filename } = config.output;
      config.output.filename = (data, info) =>
        (typeof filename === 'function' ? filename(data, info) : filename).replace('[name]', () => plainName(String(data.chunk.name ?? data.chunk.id)));
    }
    return config;
  },
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  trailingSlash: false,
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    return [
      // /rates/compare has no index page; the 15 comparisons are listed on /rates.
      { source: '/rates/compare', destination: '/rates#compare', permanent: true },
      ...HUB_REDIRECTS,
      ...LEGACY_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Old blog posts have no one-to-one match; send them to the insights index.
      { source: '/blog/:slug*', destination: '/insights', permanent: true },
    ];
  },
  async headers() {
    const prodHeaders =
      process.env.NODE_ENV === 'development'
        ? []
        : [
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
            { key: 'Content-Security-Policy', value: CSP },
          ];
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
          ...prodHeaders,
        ],
      },
      {
        source: '/brand/:path*',
        headers: [
          { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
      {
        source: '/og/:path*',
        headers: [
          { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
    ];
  },
};
