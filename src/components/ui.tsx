import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Info, ShieldCheck } from 'lucide-react';
import { TRUST_LABELS, type TrustLocale } from '@/data/trust-pages';
import { SITE, DISCLOSURE_SHORT, DISCLOSURE_FULL, waLink } from '@/data/site';
import MotionReveal from '@/components/MotionReveal';
import FooterClient from '@/components/FooterClient';
import type { Faq as FaqT } from '@/data/products';
import { GradientBackground } from '@/components/ui/dark-gradient-background';
import { WordsStagger } from '@/components/ui/words-stagger';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import InnerHeroShowcase from '@/components/hero/InnerHeroShowcase';

export const aed = (n: number) => `AED ${Math.round(n).toLocaleString('en-US')}`;
export const aedM = (n: number) => `AED ${n >= 10 ? n.toFixed(1) : n.toFixed(2)}M`;

export function JsonLd({ data }: { data: object }) {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}

/** Renders `*word*` in a heading as an Instrument Serif italic editorial accent. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return <>{parts.map((p, i) => (i % 2 ? <em key={i} className="serif font-normal">{p}</em> : p))}</>;
}
export const plain = (text: string) => text.replace(/\*/g, '');

/** Swiss Institutional Hairline Section Tag */
export function SectionTag({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`homy-tag ${light ? 'homy-tag--light' : ''}`}>
      <span className="homy-tag__ring" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

/** Swiss Signature CTA Button */
export function Cta({
  href,
  children,
  tone = 'dark',
  size,
  external,
  className = '',
}: {
  href: string;
  children: string;
  tone?: 'dark' | 'light' | 'emerald' | 'gold' | 'brass' | 'ghost';
  size?: 'sm';
  external?: boolean;
  className?: string;
}) {
  const isOutline = tone === 'ghost';
  const cls = `homy-btn ${tone === 'light' ? 'homy-btn--white' : isOutline ? 'homy-btn--outline' : ''} ${
    size === 'sm' ? 'bw-btn--sm' : ''
  } ${className}`;
  const inner = isOutline ? (
    <span>{children}</span>
  ) : (
    <>
      <span className="bw-btn__label">{children}</span>
      <span className="homy-btn__disc" aria-hidden="true">
        <span className="homy-btn__arrow-track">
          <ArrowRight size={14} strokeWidth={2.2} />
          <ArrowRight size={14} strokeWidth={2.2} />
        </span>
      </span>
    </>
  );
  return external || /^(https?:|mailto:|tel:)/.test(href) ? (
    <a href={href} className={cls} rel="noopener">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function UtilityBar() {
  return (
    <div className="bg-[#070e1a] text-xs text-white/75">
      <div className="wrap flex min-h-[36px] items-center justify-center gap-3 py-1.5 text-center">
        <p className="truncate">
          <ShieldCheck size={13} className="me-1.5 inline -translate-y-px text-[#d7b158]" />
          <b className="font-medium text-white">CBUAE EIBOR fixings</b>
          <span className="hidden sm:inline"> are published every business day. Compare your offer against the benchmark.</span>
        </p>
        <Link href="/rates/eibor-live-tracker" className="whitespace-nowrap font-semibold text-[#fcf1b7] hover:underline">
          EIBOR tracker →
        </Link>
      </div>
    </div>
  );
}

export function Disclosure({ dark = false }: { dark?: boolean }) {
  return (
    <details className={`group mt-4 max-w-2xl text-xs ${dark ? 'text-white/60' : 'text-[#4a5568]'}`}>
      <summary className="cursor-pointer list-none">
        {DISCLOSURE_SHORT}{' '}
        <span
          className={`inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline ${
            dark ? 'text-[#fcf1b7]' : 'text-[#0e6954]'
          }`}
        >
          <Info size={12} /> Rate assumptions &amp; fees
        </span>
      </summary>
      <p className="mt-2 leading-relaxed">{DISCLOSURE_FULL}</p>
    </details>
  );
}

export function Crumbs({
  items,
  home = { name: 'Home', href: '/' },
  dark = false,
}: {
  items: { name: string; href: string }[];
  home?: { name: string; href: string };
  dark?: boolean;
}) {
  const all = [home, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-xs font-medium ${dark ? 'text-white/65' : 'text-[#4a5568]'}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && (
                <span aria-hidden="true" className={dark ? 'text-white/30' : 'text-[#cbd5e1]'}>
                  /
                </span>
              )}
              {i < all.length - 1 ? (
                <Link href={c.href} className={`transition ${dark ? 'hover:text-[#fad04e]' : 'hover:text-[#070e1a]'}`}>
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className={`font-semibold ${dark ? 'text-white' : 'text-[#070e1a]'}`}>
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: SITE.url + c.href,
          })),
        }}
      />
    </>
  );
}

/** Shared sculpted top-left & top-right concave paper ears matching the Home Hero silhouette site-wide. */
export function SculptedHeroEars() {
  return (
    <>
      <div className="nxh-ear nxh-ear--left" aria-hidden="true">
        <svg className="nxh-fillet nxh-fillet--top" viewBox="0 0 32 32" fill="none">
          <path d="M0 0H32C14.3269 0 0 14.3269 0 32V0Z" fill="var(--color-canvas)" />
        </svg>
        <svg className="nxh-fillet nxh-fillet--bottom" viewBox="0 0 32 32" fill="none">
          <path d="M0 0H32C14.3269 0 0 14.3269 0 32V0Z" fill="var(--color-canvas)" />
        </svg>
      </div>
      <div className="nxh-ear nxh-ear--right" aria-hidden="true">
        <svg className="nxh-fillet nxh-fillet--top" viewBox="0 0 32 32" fill="none">
          <path d="M32 0H0C17.6731 0 32 14.3269 32 32V0Z" fill="var(--color-canvas)" />
        </svg>
        <svg className="nxh-fillet nxh-fillet--bottom" viewBox="0 0 32 32" fill="none">
          <path d="M32 0H0C17.6731 0 32 14.3269 32 32V0Z" fill="var(--color-canvas)" />
        </svg>
      </div>
    </>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  capsule,
  children,
  aside,
  updated = true,
  home,
}: {
  home?: { name: string; href: string };
  crumbs: { name: string; href: string }[];
  eyebrow?: string;
  title: string;
  capsule?: string;
  children?: ReactNode;
  aside?: ReactNode | false;
  updated?: boolean;
}) {
  const cut = title.indexOf(': ');
  const [head, sub] = cut > 0 ? [title.slice(0, cut), title.slice(cut + 2)] : [title, ''];
  const side = aside === false ? null : aside ?? <InnerHeroShowcase />;
  const sideCols = side ? 'lg:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)]' : '';
  return (
    <section className="nxh-stage nxh-stage--inner -mt-[80px] max-sm:-mt-[68px]">
      <div className="nxh-card nxh-card--inner nxh-card--twilight bw-pagehero">
        <SculptedHeroEars />
        <div className="nxh-mist nxh-mist--inner" aria-hidden="true" />
        <div className="wrap relative z-10 py-10 lg:py-14">
          <Crumbs items={crumbs} home={home} dark />
          <div className={`mt-6 grid gap-10 ${sideCols ? `${sideCols} lg:items-center` : ''}`}>
            <div className="bw-ph-main min-w-0">
              {eyebrow && (
                <div className="mb-4">
                  <SectionTag light>{eyebrow}</SectionTag>
                </div>
              )}
              <h1 className="max-w-4xl !text-white [overflow-wrap:anywhere]" aria-label={sub ? `${head}: ${sub}` : head}>
                <WordsStagger text={head} delay={0.08} />
                {sub && (
                  <span className="mt-3 block font-display text-[clamp(1.25rem,2.1vw,1.75rem)] font-semibold leading-snug tracking-[-0.02em] text-[#fad04e]">
                    {sub}
                  </span>
                )}
              </h1>
              {capsule && (
                <div className="bw-capsule mt-5 max-w-2xl" data-capsule>
                  <p className="text-[16px] leading-relaxed text-white/90">{capsule}</p>
                  {updated && <p className="mt-2.5 text-xs font-medium text-white/65">{SITE.asOf}</p>}
                </div>
              )}
              {children}
            </div>
            {side && <div className="min-w-0">{side}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Section({
  id,
  title,
  eyebrow,
  intro,
  children,
  tone = 'white',
  action,
}: {
  id?: string;
  title: string;
  eyebrow?: string;
  intro?: string;
  children: ReactNode;
  tone?: 'white' | 'mist' | 'navy';
  action?: { label: string; href: string };
}) {
  // Light tones blend into the page background; only navy keeps its own surface.
  const bg = tone === 'navy' ? 'bw-section--navy bg-[#070e1a] text-white' : tone === 'mist' ? 'bw-section--mist' : '';
  const dark = tone === 'navy';
  return (
    <section id={id} className={`bw-section ${bg} py-[72px] lg:py-[92px]`}>
      <MotionReveal className="wrap relative z-10">
        <div className="homy-head">
          <div className="homy-head__left">
            {eyebrow && <SectionTag light={dark}>{eyebrow}</SectionTag>}
            <h2 className={`homy-h2 ${dark ? '!text-white' : ''}`}>
              <Rich text={title} />
            </h2>
          </div>
          {(intro || action) && (
            <div className="homy-head__right">
              {intro && <p className={`homy-sub ${dark ? '!text-white/70' : ''}`}>{intro}</p>}
              {action && (
                <Cta href={action.href} tone={dark ? 'light' : 'dark'} size="sm">
                  {action.label}
                </Cta>
              )}
            </div>
          )}
        </div>
        {children}
      </MotionReveal>
    </section>
  );
}

export function Facts({ facts }: { facts: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
      {facts.map(([k, v]) => (
        <div
          key={k}
          className="bw-fact max-sm:odd:last:col-span-2"
        >
          <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4a5568]">{k}</dt>
          <dd
            className={`mt-1.5 text-lg font-bold text-[#070e1a] ${
              /^[\d+−-]|^AED|^3M/.test(v) ? 'num' : 'font-display'
            }`}
          >
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqList({ faqs }: { faqs: FaqT[] }) {
  if (!faqs.length) return null;
  return (
    <>
      <div className="homy-faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="homy-faq-item group">
            <summary className="homy-faq-btn list-none">
              <h3 style={{ font: 'inherit', margin: 0 }}>{f.q}</h3>
              <span className="homy-faq-icon bg-[#f7f8fa] transition group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="homy-faq-panel">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
    </>
  );
}

export function LinkGrid({
  links,
  cols = 3,
}: {
  links: { title: string; body?: string; href: string; tag?: string; logo?: string }[];
  cols?: 2 | 3 | 4;
}) {
  const c = cols === 4 ? 'lg:grid-cols-4' : cols === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3';
  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${c}`}>
      {links.map((l) => {
        const go = (
          <span className="bw-tile__go shrink-0" aria-hidden="true">
            <ArrowRight size={16} className="rtl:rotate-180" />
          </span>
        );
        // Title-only tiles: one compact row, no empty card body.
        if (!l.body && !l.logo && !l.tag)
          return (
            <Link key={l.href} href={l.href} className="bw-tile bw-tile--row group">
              <span className="font-display text-[16.5px] font-bold leading-snug tracking-[-0.015em] text-[#070e1a]">{l.title}</span>
              {go}
            </Link>
          );
        return (
          <Link key={l.href} href={l.href} className={`bw-tile group ${l.logo ? 'bw-tile--logo' : ''}`}>
            <div>
              {l.logo && (
                <span className="mb-4 flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-[132px] items-center justify-start rounded-[10px] border border-[#dedad0] bg-white px-3 py-1.5">
                    <img
                      src={l.logo}
                      alt=""
                      width={108}
                      height={26}
                      className="h-6 w-[108px] object-contain object-left"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  {go}
                </span>
              )}
              {l.tag && <span className="tag mb-3 self-start">{l.tag}</span>}
              <span className="block font-display text-[18px] font-bold leading-snug tracking-[-0.015em] text-[#070e1a]">
                {l.title}
              </span>
              {l.body && <span className="mt-2.5 block text-[14.5px] leading-relaxed text-[#4a5260]">{l.body}</span>}
            </div>
            {!l.logo && <span className="self-end">{go}</span>}
          </Link>
        );
      })}
    </div>
  );
}

export function CtaBand({
  title,
  body,
  locale = 'en',
}: {
  title?: string;
  body?: string;
  locale?: TrustLocale;
}) {
  const L = TRUST_LABELS[locale];
  title ??= locale === 'en' ? 'Find out what the banks will offer you' : L.ctaTitle;
  body ??=
    locale === 'en'
      ? 'Share your income and the property you have in mind. We will come back with a realistic budget and the lenders worth applying to, usually the same day.'
      : L.ctaBody;
  return (
    <section className="bw-final-cta" aria-label="Talk to a Betterway mortgage expert">
      <GradientBackground className="!min-h-0">
        <div className="wrap pb-36 pt-20 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:pb-44 lg:pt-24">
          <div className="max-w-2xl">
            <img loading="lazy" decoding="async" src="/brand/logo-horizontal-dark.svg" alt="Betterway Mortgages" width={1120} height={330} className="h-10 w-auto" />
            <h2 className="homy-h2 mt-6 !text-white">
              <Rich text={title} />
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/85">{body}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Cta href="/get-started" tone="light">
              {L.ctaBook}
            </Cta>
            <a
              href={waLink()}
              rel="noopener"
              className="bw-wa-btn bw-wa-btn--dark"
            >
              <WhatsAppIcon size={17} brand />
              {L.ctaWhatsApp}
            </a>
          </div>
        </div>
      </GradientBackground>
    </section>
  );
}

/** Institutional Midnight Navy Footer — 100% localized across EN, AR, RU, ZH, FR, ES */
export function Footer() {
  return <FooterClient />;
}

export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['FinancialService', 'LocalBusiness'],
    '@id': `${SITE.url}/#org`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/brand/logo-light-4k.png`,
    image: `${SITE.url}/og.png`,
    telephone: SITE.phoneHref.replace('tel:', ''),
    email: SITE.email,
    areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ras Al Khaimah'],
    openingHours: 'Mo-Sa 09:00-19:00',
  };
}
