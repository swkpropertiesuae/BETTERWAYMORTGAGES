import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import '../globals.css';
import '../brand.css';
import { JsonLd } from '@/components/ui';
import Analytics from '@/components/Analytics';
import LiveAnnouncementBar from '@/components/LiveAnnouncementBar';
import ExecutiveConciergeDock from '@/components/ExecutiveConciergeDock';
import MobileActionBar from '@/components/MobileActionBar';
import HeaderScrollState from '@/components/HeaderScrollState';
import { LocaleCurrencyProvider } from '@/components/LocaleCurrencyContext';
import { enhancedOrgSchema, websiteSchema } from '@/lib/seo-schema';
import { LICENCE, OFFICE_HOURS, SITE, SOCIALS, waLink } from '@/data/site';
import { HUB } from '@/data/hub-links';
import { AR_UI } from '@/data/ar';
import { fitDescription, ogImage } from '@/lib/seo-meta';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  robots: { index: true, follow: true },
  title: { default: 'بيترواي للتمويل العقاري — قارن 24 بنكاً في الإمارات', template: '%s | بيترواي للتمويل العقاري' },
  description: fitDescription('استشارات تمويل عقاري مستقلة في الإمارات. قارن خيارات التمويل وافهم التكاليف قبل التقديم.'),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-64x64.png', sizes: '64x64', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-128x128.png', sizes: '128x128', type: 'image/png' },
      { url: '/favicon-256x256.png', sizes: '256x256', type: 'image/png' },
      { url: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: [{ url: '/favicon.ico' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#0E6954' }],
  },
  manifest: '/site.webmanifest',
  openGraph: { locale: 'ar_AE', images: [ogImage('/ar')] },
};

export const viewport: Viewport = { themeColor: '#070E1A' };

const NAV: [string, string][] = [
  [AR_UI.mortgages, '/ar#mortgages'],
  [AR_UI.calculators, '/ar#calculators'],
  [AR_UI.rates, '/ar#rates'],
  [AR_UI.areas, '/ar#areas'],
];

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="relative min-h-screen bg-transparent text-ink">
        <LocaleCurrencyProvider initialLocale="ar">
          <LiveAnnouncementBar />
          <header className="bw-header" data-over-hero="false" data-home-hero="false" data-dark-hero="false" data-scrolled="true">
            <div className="wrap bw-header__bar">
              <Link href="/ar" aria-label="بيترواي" className="bw-header__logo shrink-0">
                <img src="/brand/logo-horizontal-light.svg" alt="Betterway Mortgages" width={1004} height={276} fetchPriority="high" />
              </Link>
              <nav className="hidden gap-4 lg:flex" aria-label="الرئيسية">
                {NAV.map(([l, h]) => (
                  <Link
                    key={h}
                    href={h}
                    className="whitespace-nowrap px-2.5 py-2 text-[14px] font-medium text-[#4a5568] transition hover:text-[#070e1a]"
                  >
                    {l}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1 rounded-[10px] border border-[#e4dfd5] bg-[#f3f1eb] px-2.5 py-1.5 text-[11px] font-semibold text-[#070e1a] sm:inline-flex">
                  <Link href="/" lang="en" className="px-1.5 py-0.5 hover:text-[#0e6954]">EN</Link>
                  <Link href="/ru" lang="ru" className="px-1.5 py-0.5 hover:text-[#0e6954]">RU</Link>
                  <Link href="/zh" lang="zh" className="px-1.5 py-0.5 hover:text-[#0e6954]">中文</Link>
                  <Link href="/fr" lang="fr" className="px-1.5 py-0.5 hover:text-[#0e6954]">FR</Link>
                  <Link href="/es" lang="es" className="px-1.5 py-0.5 hover:text-[#0e6954]">ES</Link>
                </div>
                <Link
                  href="/"
                  lang="en"
                  className="inline-flex h-9 items-center justify-center rounded-[10px] border border-[#e4dfd5] px-3 text-xs font-semibold text-[#070e1a] transition hover:border-[#070e1a] sm:hidden"
                >
                  {AR_UI.english}
                </Link>
                <a href={HUB.clientSignIn} className="nxh-hdr-pill nxh-hdr-pill--light !h-9 !px-4 !text-[13px]">
                  <span>تسجيل الدخول</span>
                </a>
                <a
                  href={waLink('مرحباً بيترواي، أرغب في الحصول على عرض تمويل عقاري.')}
                  rel="noopener"
                  className="homy-btn bw-btn--sm max-sm:hidden"
                >
                  <span>{AR_UI.cta}</span>
                </a>
              </div>
            </div>
          </header>
          <HeaderScrollState />
          <main id="main">{children}</main>
          <footer className="bw-footer">
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-transparent via-[#d7b158]/50 to-transparent"
            />
            <div className="wrap space-y-5 py-14 text-sm">
              <img loading="lazy" decoding="async"
                src="/brand/logo-horizontal-dark.svg"
                alt="Betterway Mortgages"
                width={1004}
                height={276}
                className="h-11 w-auto max-w-full"
              />
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-white/80">
                <a href={SITE.phoneHref} className="ulink">
                  <span dir="ltr" className="num">{SITE.phone}</span>
                </a>
                <a href={`mailto:${SITE.infoEmail}`} className="ulink">
                  <span className="me-1.5 text-xs text-white/55">معلومات</span>
                  <span dir="ltr">{SITE.infoEmail}</span>
                </a>
                <a href={`mailto:${SITE.supportEmail}`} className="ulink">
                  <span className="me-1.5 text-xs text-white/55">الدعم</span>
                  <span dir="ltr">{SITE.supportEmail}</span>
                </a>
              </div>
              <p className="text-xs text-white/60">نرد خلال 30 دقيقة، من الاثنين إلى السبت {OFFICE_HOURS.opens}–{OFFICE_HOURS.closes} بتوقيت الخليج · دبي، الإمارات العربية المتحدة</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-white/75" aria-label="تابعنا">
                {SOCIALS.map((so) => (
                  <li key={so.name}>
                    <a href={so.href} target="_blank" rel="noopener me" className="ulink hover:text-white">
                      {so.name}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="max-w-3xl text-xs leading-relaxed text-white/55">{AR_UI.disclosure}</p>
              <p className="border-t border-white/10 pt-5 text-xs text-white/60">
                © 2026 Betterway Mortgage Broker L.L.C · وسيط رهن عقاري مرخّص من دائرة الاقتصاد والسياحة في دبي، رخصة رقم{' '}
                {LICENCE.number} ·{' '}
                <Link href="/ar/how-we-get-paid" className="ulink text-white/85">
                  كيف نتقاضى أجرنا
                </Link>{' '}
                ·{' '}
                <Link href="/ar/data-security" className="ulink text-white/85">
                  أمن البيانات
                </Link>{' '}
                ·{' '}
                <Link href="/privacy-and-cbuae-disclosure" className="ulink text-white/85">
                  الإفصاح والخصوصية
                </Link>
              </p>
            </div>
          </footer>
          <ExecutiveConciergeDock showHotOffersTrigger={false} />
          <MobileActionBar />
          <Analytics />
          <JsonLd data={enhancedOrgSchema()} />
          <JsonLd data={websiteSchema()} />
        </LocaleCurrencyProvider>
      </body>
    </html>
  );
}
