'use client';

import Link from 'next/link';
import { ArrowRight, Briefcase, Check, Globe2, HardHat, Landmark, RefreshCw, UserRound } from 'lucide-react';
import HomeHero from '@/components/home/HomeHero';
import { HomyFaqAccordion } from '@/components/home/HomySections';
import LogoMarquee from '@/components/LogoMarquee';
import ReviewsMarquee from '@/components/ReviewsMarquee';
import { SwissReveal } from '@/components/ui/MotionPrimitives';
import { GradientBackground } from '@/components/ui/dark-gradient-background';
import { TextWordFlip } from '@/components/ui/text-word-flip';
import { FeatureSection } from '@/components/ui/feature-section';
import { Timeline } from '@/components/ui/timeline';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { BANKS } from '@/data/banks';
import { HOME_COPY } from '@/data/home-copy';
import { HUB } from '@/data/hub-links';
import { PHOTOS, srcOf, srcSetOf } from '@/data/images';
import { GOOGLE_REVIEWS_URL } from '@/data/reviews';
import { waLink } from '@/data/site';
import { TRUST_LABELS, trustPath } from '@/data/trust-pages';

const PROFILE_ICONS: Record<string, typeof UserRound> = {
  expat: UserRound,
  nationals: Landmark,
  nonres: Globe2,
  self: Briefcase,
  switch: RefreshCw,
  offplan: HardHat,
};

function Head({ eyebrow, title, sub, id, light }: { eyebrow: string; title: string; sub?: string; id: string; light?: boolean }) {
  return (
    <div className="max-w-3xl space-y-3">
      <span className={`homy-tag ${light ? 'homy-tag--light' : ''}`}>
        <span className="homy-tag__ring" aria-hidden="true" />
        <span>{eyebrow}</span>
      </span>
      <h2 id={id} className={`holo-display-h3 ${light ? '!text-white' : ''}`}>
        {title}
      </h2>
      {sub && <p className={light ? 'text-[16px] leading-relaxed text-white/75' : 'holo-lead !text-[16.5px]'}>{sub}</p>}
    </div>
  );
}

function StartButton({ label, className = '' }: { label: string; className?: string }) {
  return (
    <Link href="/get-started" className={`homy-btn bw-btn--sm ${className}`}>
      <span>{label}</span>
      <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
        <ArrowRight size={13} strokeWidth={2.2} className="rtl:rotate-180" />
      </span>
    </Link>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-[#0e6954]">
      {children}
      <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
    </Link>
  );
}

/**
 * Home, in seven sections, the same in every language:
 * 1 promise and lender panel, 2 why Betterway, 3 who we help, 4 how it works, 5 client reviews, 6 for agents,
 * 7 questions and the closing call. Anything longer belongs on its own page and is linked from here.
 * `directory` is an optional link index shown under the questions (the Arabic home uses it).
 */
export default function HomeExperience({ directory }: { directory?: React.ReactNode } = {}) {
  const { locale } = useLocaleCurrency();
  const c = HOME_COPY[locale];
  const paid =
    locale === 'ar'
      ? { label: 'كيف نحصل على أجرنا', href: '/ar/how-we-get-paid' }
      : { label: TRUST_LABELS[locale].paid, href: trustPath(locale, 'how-we-get-paid') };

  return (
    <div className="holo-canvas">
      {/* 1. The promise, then the lenders behind it */}
      <HomeHero>
        <div className="wrap pb-8 pt-10 text-center lg:pb-10 lg:pt-14">
          <p className="font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-bold tracking-[-0.02em] text-[#070e1a]">{c.banks.title}</p>
          <div className="mt-7">
            <LogoMarquee
              label="24 licensed UAE banks on the Betterway Mortgages panel"
              items={BANKS.map((b) => ({ id: b.key, label: b.name, logo: b.logo, href: '/get-started' }))}
              speed={64}
            />
          </div>
          <p className="mx-auto mt-7 max-w-3xl text-[12px] leading-relaxed text-[#5b6472]">{c.ui.trademark}</p>
        </div>
      </HomeHero>

      {/* 2. Why Betterway */}
      <section className="holo-section holo-section--mint" aria-labelledby="why-title">
        <SwissReveal className="wrap">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <Head id="why-title" eyebrow={c.why.eyebrow} title={c.why.title} />
              <figure className="bw-photo-frame mt-8 aspect-[16/10]">
                <picture>
                  <source type="image/avif" srcSet={srcSetOf(PHOTOS.homeAdvisory, 'avif')} sizes="(min-width: 1024px) 600px, 90vw" />
                  <img
                    src={srcOf(PHOTOS.homeAdvisory)}
                    srcSet={srcSetOf(PHOTOS.homeAdvisory)}
                    sizes="(min-width: 1024px) 600px, 90vw"
                    alt={PHOTOS.homeAdvisory.alt}
                    width={PHOTOS.homeAdvisory.width}
                    height={PHOTOS.homeAdvisory.height}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>
              <h3 className="mt-8 font-display text-[17px] font-semibold text-[#070e1a]">{c.experience.title}</h3>
              <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.7] text-[#4a5568]">{c.experience.body}</p>
              <div className="mt-3 flex flex-wrap gap-x-8">
                <TextLink href="/our-underwriters">{c.experience.cta}</TextLink>
                <TextLink href={paid.href}>{paid.label}</TextLink>
              </div>
            </div>
            <ul className="bw-why-list">
              {c.why.items.map((it) => (
                <li key={it.title}>
                  <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] font-semibold leading-tight tracking-[-0.025em] text-[#070e1a]">{it.title}</h3>
                  <p className="mt-2.5 max-w-[60ch] text-[15.5px] leading-[1.7] text-[#4a5568]">{it.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </SwissReveal>
      </section>

      {/* 3. Who we help */}
      <section className="holo-section" aria-labelledby="profiles-title">
        <SwissReveal className="wrap">
          <Head id="profiles-title" eyebrow={c.profiles.eyebrow} title={c.profiles.title} sub={c.profiles.sub} />
          <FeatureSection
            className="mt-10"
            label={c.profiles.title}
            pauseLabel={c.ui.pause}
            playLabel={c.ui.play}
            features={c.profiles.items.map((it) => {
              const Icon = PROFILE_ICONS[it.id] ?? UserRound;
              return {
                id: it.id,
                title: it.title,
                icon: <Icon aria-hidden />,
                description: it.summary,
                visual: (
                  <div className="flex h-full flex-col p-7 sm:p-9">
                    <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-bold tracking-[-0.025em] text-[#070e1a]">{it.title}</h3>
                    <p className="mt-3 text-[15.5px] leading-[1.7] text-[#3d4654]">{it.body}</p>
                    <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-[#e4dfd5] bg-[#e4dfd5]">
                      {it.facts.map(([k, v]) => (
                        <div key={k} className="bg-[#f6f4ef] px-4 py-3">
                          <dt className="text-[11.5px] leading-snug text-[#5b6472]">{k}</dt>
                          <dd className="num mt-1 font-display text-[16px] font-bold text-[#070e1a]">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a6518]">{c.ui.docs}</p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {it.docs.map((d) => (
                        <li key={d} className="rounded-full border border-[#e4dfd5] px-3 py-1 text-[12.5px] text-[#3d4654]">
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5">
                      <TextLink href={it.href}>
                        {c.readMore}: {it.title}
                      </TextLink>
                    </div>
                  </div>
                ),
              };
            })}
          />
        </SwissReveal>
      </section>

      {/* 4. How it works */}
      <section className="holo-section holo-section--mint" aria-labelledby="process-title">
        <div className="wrap">
          <SwissReveal className="flex flex-wrap items-end justify-between gap-6">
            <Head id="process-title" eyebrow={c.process.eyebrow} title={c.process.title} sub={c.process.sub} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <StartButton label={c.hero.ctaPrimary} />
              <TextLink href={locale === 'ar' ? '/ar#calculators' : '/calculators'}>{c.ui.calculators}</TextLink>
            </div>
          </SwissReveal>
          <div className="mt-10">
            <Timeline
              data={c.process.items.map((it) => ({
                kicker: it.kicker,
                title: it.title,
                content: (
                  <div className="max-w-2xl pb-2">
                    <p className="text-[15px] leading-[1.65] text-[#3d4654] sm:text-[16px] sm:leading-[1.75]">{it.body}</p>
                    <ul className="mt-4 space-y-2.5 sm:mt-5">
                      {it.list.map((x) => (
                        <li key={x} className="flex items-start gap-3 text-[14.5px] text-[#0b1320]">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e4e0d6] text-[#0e6954]" aria-hidden="true">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      {/* 5. Client reviews */}
      <section className="holo-section" aria-labelledby="reviews-title">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <Head id="reviews-title" eyebrow={c.reviews.eyebrow} title={c.reviews.title} />
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="homy-btn homy-btn--outline bw-btn--sm">
            {c.reviews.cta}
          </a>
        </div>
        <div className="mt-10">
          <ReviewsMarquee />
        </div>
      </section>

      {/* 6. For agents */}
      <section className="holo-section holo-section--dark" aria-labelledby="agents-title">
        <SwissReveal className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <Head id="agents-title" eyebrow={c.agents.eyebrow} title={c.agents.title} sub={c.agents.sub} light />
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/partners" className="homy-btn homy-btn--white bw-btn--sm">
                  <span>{c.agents.cta}</span>
                  <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                    <ArrowRight size={13} strokeWidth={2.2} className="rtl:rotate-180" />
                  </span>
                </Link>
                <a
                  href={HUB.partnerSignIn}
                  className="inline-flex h-11 items-center rounded-[10px] border border-white/25 px-4 text-[13px] font-semibold text-white transition-colors hover:border-[#d7b158] hover:text-[#fcf1b7]"
                >
                  {c.agents.signIn}
                </a>
              </div>
            </div>
            <ul className="divide-y divide-white/12 border-y border-white/12">
              {c.agents.points.map(([title, body]) => (
                <li key={title} className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0e6954] text-white" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold leading-snug text-white">{title}</h3>
                    <p className="mt-1 max-w-[56ch] text-[14.5px] leading-relaxed text-white/75">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </SwissReveal>
      </section>

      {/* 7. Questions, then the closing call */}
      <section id="faq" aria-labelledby="faq-title">
        <div className="holo-section !border-t-0">
          <div className="wrap">
            <div className="homy-faq-grid">
              <div className="homy-faq-left">
                <Head id="faq-title" eyebrow={c.faq.eyebrow} title={c.faq.title} />
                <div className="mt-6 flex flex-wrap gap-3">
                  <StartButton label={c.hero.ctaPrimary} />
                  <a href={waLink()} rel="noopener" className="bw-wa-btn !h-[40px]">
                    <WhatsAppIcon size={16} brand />
                    {c.talk}
                  </a>
                </div>
              </div>
              <HomyFaqAccordion faqs={c.faq.items} />
            </div>
            {directory}
          </div>
        </div>

        <div className="bw-final-cta">
          <GradientBackground className="!min-h-0">
            <div className="wrap pb-24 pt-20 text-center lg:pb-32 lg:pt-28">
              <img loading="lazy" decoding="async" src="/brand/logo-horizontal-dark.svg" alt="Betterway Mortgages" width={1004} height={276} className="mx-auto h-12 w-auto" />
              <h2 id="final-cta-title" className="mx-auto mt-9 max-w-3xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                <span className="block">{c.final.lead}</span>
                <TextWordFlip words={c.final.words} className="block min-h-[1.15em] text-[#f3d27a]" />
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-white/80">{c.final.sub}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link href="/get-started" className="homy-btn homy-btn--white !h-[54px] !px-7">
                  <span>{c.hero.ctaPrimary}</span>
                  <span className="homy-btn__disc" aria-hidden="true">
                    <span className="homy-btn__arrow-track">
                      <ArrowRight size={14} strokeWidth={2.2} />
                    </span>
                  </span>
                </Link>
                <a href={waLink()} rel="noopener" className="bw-wa-btn bw-wa-btn--dark !h-[54px] !px-6">
                  <WhatsAppIcon size={18} brand />
                  {c.talk}
                </a>
              </div>
            </div>
          </GradientBackground>
        </div>
      </section>
    </div>
  );
}
