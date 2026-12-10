import type { Metadata } from 'next';
import { fitTitle, fitDescription, hreflang } from '@/lib/seo-meta';
import { CtaBand, FaqList, PageHero, Section } from '@/components/ui';
import {
  PAID,
  SECURITY,
  TRUST_LABELS,
  trustAlternates,
  trustPath,
  type TrustLocale,
} from '@/data/trust-pages';

const OG_LOCALE: Record<TrustLocale, string> = { en: 'en_AE', ru: 'ru_RU', zh: 'zh_CN', fr: 'fr_FR', es: 'es_ES' };
const homeOf = (l: TrustLocale) => ({ name: TRUST_LABELS[l].home, href: l === 'en' ? '/' : `/${l}` });

export function paidMetadata(l: TrustLocale): Metadata {
  const c = PAID[l];
  return {
    title: fitTitle(c.metaTitle),
    description: fitDescription(c.metaDescription),
    alternates: { canonical: trustPath(l, 'how-we-get-paid'), languages: hreflang(trustPath(l, 'how-we-get-paid'), trustAlternates('how-we-get-paid')) },
    openGraph: { type: 'website', siteName: 'Betterway Mortgages', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Betterway Mortgages' }], locale: OG_LOCALE[l], url: trustPath(l, 'how-we-get-paid') },
  };
}

export function securityMetadata(l: TrustLocale): Metadata {
  const c = SECURITY[l];
  return {
    title: fitTitle(c.metaTitle),
    description: fitDescription(c.metaDescription),
    alternates: { canonical: trustPath(l, 'data-security'), languages: hreflang(trustPath(l, 'data-security'), trustAlternates('data-security')) },
    openGraph: { type: 'website', siteName: 'Betterway Mortgages', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Betterway Mortgages' }], locale: OG_LOCALE[l], url: trustPath(l, 'data-security') },
  };
}

export function HowWeGetPaidPage({ locale }: { locale: TrustLocale }) {
  const c = PAID[locale];
  return (
    <div lang={locale === 'zh' ? 'zh-Hans' : locale}>
      <PageHero
        home={homeOf(locale)}
        crumbs={[{ name: c.crumb, href: trustPath(locale, 'how-we-get-paid') }]}
        eyebrow={c.eyebrow}
        title={c.title}
        capsule={c.capsule}
        updated={false}
      />
      <Section title={c.stepsTitle} tone="mist">
        <ol className="grid gap-4 md:grid-cols-3">
          {c.steps.map(([h, p]) => (
            <li key={h} className="rounded-[16px] border border-[#e3e7ee] bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-[#070e1a]">{h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">{p}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title={c.steerTitle}>
        <div className="prose-bw max-w-3xl">
          <p>{c.steerIntro}</p>
          {c.steer.map(([b, t]) => (
            <p key={b}>
              <strong>{b}</strong> {t}
            </p>
          ))}
        </div>
      </Section>
      <Section title={c.faqTitle} tone="mist">
        <div className="max-w-3xl">
          <FaqList faqs={c.faqs} />
        </div>
      </Section>
      <CtaBand locale={locale} title={TRUST_LABELS[locale].ctaTitle} body={TRUST_LABELS[locale].ctaBody} />
    </div>
  );
}

export function DataSecurityPage({ locale }: { locale: TrustLocale }) {
  const c = SECURITY[locale];
  return (
    <div lang={locale === 'zh' ? 'zh-Hans' : locale}>
      <PageHero
        home={homeOf(locale)}
        crumbs={[{ name: c.crumb, href: trustPath(locale, 'data-security') }]}
        eyebrow={c.eyebrow}
        title={c.title}
        capsule={c.capsule}
        updated={false}
      />
      <Section title={c.blocksTitle}>
        <div className="max-w-3xl space-y-10">
          {c.blocks.map(([h, ps]) => (
            <div key={h}>
              <h3 className="font-display text-xl font-semibold">{h}</h3>
              <div className="prose-bw mt-3">
                {ps.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title={c.faqTitle} tone="mist">
        <div className="max-w-3xl">
          <FaqList faqs={c.faqs} />
        </div>
      </Section>
      <CtaBand locale={locale} />
    </div>
  );
}
