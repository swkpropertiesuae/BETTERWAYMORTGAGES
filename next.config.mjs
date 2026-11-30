/** Institutional UAE mortgage advisory platform with live CBUAE EIBOR feed, Betterway OS lead intake proxy, and hardened security headers. */
// The OS origin follows the same env var the site uses for its OS links (src/data/site.ts).
const OS_ORIGIN = new URL(process.env.NEXT_PUBLIC_OS_URL || 'https://betterwayos.vercel.app').origin;

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  `connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com ${OS_ORIGIN}`,
  "media-src 'self'",
  "frame-src 'self' https://www.openstreetmap.org https://www.google.com https://maps.google.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
  `form-action 'self' ${OS_ORIGIN}`,
].join('; ');

export default {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  trailingSlash: false,
  poweredByHeader: false,
  images: { unoptimized: true },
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
          ...prodHeaders,
        ],
      },
    ];
  },
};
