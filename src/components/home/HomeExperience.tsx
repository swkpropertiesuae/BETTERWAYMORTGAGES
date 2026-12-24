'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Cpu,
  Globe2,
  HardHat,
  Landmark,
  Layers,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  UserRound,
  X,
} from 'lucide-react';
import HomeHero from '@/components/home/HomeHero';
import { HomyFaqAccordion } from '@/components/home/HomySections';
import HoloMortgageCalc from '@/components/ecosystem/HoloMortgageCalc';
import LogoMarquee from '@/components/LogoMarquee';
import { SwissReveal } from '@/components/ui/MotionPrimitives';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { GradientBackground } from '@/components/ui/dark-gradient-background';
import { TextWordFlip } from '@/components/ui/text-word-flip';
import { FeatureSection } from '@/components/ui/feature-section';
import { Timeline } from '@/components/ui/timeline';
import { NumberTicker } from '@/components/ui/number-ticker';
import { cashToClose } from '@/lib/math';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { CardCarousel } from '@/components/ui/card-carousel';
import { AR_CALCS, TOOLS, toolHref } from '@/data/tools';
import { HUB } from '@/data/hub-links';
import { TOOL_I18N } from '@/data/tool-i18n';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { BANKS } from '@/data/banks';
import { HOME_COPY } from '@/data/home-copy';
import { PHOTOS, srcOf, srcSetOf } from '@/data/images';
import { LICENCE, waLink } from '@/data/site';
import { DEVELOPERS } from '@/data/developers';
import { GOOGLE_REVIEWS_URL } from '@/data/reviews';
import ReviewsMarquee from '@/components/ReviewsMarquee';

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
      {sub && <p className={light ? 'text-[16px] leading-relaxed text-white/70' : 'holo-lead !text-[16.5px]'}>{sub}</p>}
    </div>
  );
}

/**
 * Home: competitor-grade broker narrative. Promise -> 24-bank panel -> why us -> us vs direct ->
 * services -> how it works -> estimate -> partners -> FAQ -> CTA. Names the panel, never per-bank pricing.
 */
export default function HomeExperience({ beforeFinal }: { beforeFinal?: React.ReactNode } = {}) {
  const { t, ext, locale } = useLocaleCurrency();
  const c = HOME_COPY[locale];
  const hubIcons = [Smartphone, ShieldCheck, Building2, CheckCircle2] as const;
  const coreIcons = [Layers, ShieldCheck, Building2, CheckCircle2] as const;
  const profileIcons: Record<string, typeof UserRound> = {
    expat: UserRound,
    nationals: Landmark,
    nonres: Globe2,
    self: Briefcase,
    switch: RefreshCw,
    offplan: HardHat,
  };
  const example = cashToClose({ price: 2_000_000, downPct: 20, bankFeePct: 1 });
  const fmt = (n: number) => `AED ${Math.round(n).toLocaleString('en-US')}`;
  const costAmounts = [
    example.down,
    example.dld,
    example.mortgageReg,
    example.agencyFee,
    example.bankFee,
    example.trustee,
    example.valuation,
  ];
  const costRows = c.ui.costRows.map(([label, basis], i) => [label, basis, costAmounts[i]] as const);

  return (
    <div className="holo-canvas">
      <HomeHero />

      {/* 24-bank panel */}
      <section aria-labelledby="banks-title" className="pb-14 pt-4 lg:pb-16 lg:pt-6">
        <div className="wrap">
          {/* The lender panel sits directly under the hero, ahead of the section copy. */}
          <LogoMarquee
            label="24 licensed UAE banks on the Betterway Mortgages panel"
            items={BANKS.map((b) => ({ id: b.key, label: b.name, logo: b.logo, href: '/get-started' }))}
            speed={64}
          />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <h2 id="banks-title" className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#070e1a]">
              {c.banks.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#4a5568]">{c.banks.sub}</p>
          </div>
          <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-[#e4dfd5] bg-[#e4dfd5] lg:grid-cols-4">
            {(
              [
                [BANKS.length, 0],
                [7, 0],
                [6, 0],
                [2023, 2000],
              ] as const
            ).map(([v, from], i) => {
              const [k, note] = c.ui.stats[i];
              return (
              <div key={k} className="bg-[#fffefc] px-5 py-6 text-center">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4a5568]">{k}</dt>
                <dd className="mt-1.5 font-display text-[28px] font-bold text-[#070e1a]">
                  <NumberTicker target={v} from={from} />
                </dd>
                <dd className="mt-1 text-xs text-[#4a5568]">{note.replace('{licence}', LICENCE.number)}</dd>
              </div>
              );
            })}
          </dl>
          <div className="mx-auto mt-12 max-w-5xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0e6954]">
              {c.ui.developers}
            </p>
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {DEVELOPERS.map((d) => (
                <li key={d.name}>
                  <img
                    src={d.logo}
                    alt={d.name}
                    width={120}
                    height={36}
                    loading="lazy"
                    className="h-8 w-[120px] object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-3xl text-[11px] leading-relaxed text-[#6b7584]">
              Bank and developer names and logos are trademarks of their owners and are shown to identify the lenders on
              our panel and the developers whose projects we arrange finance for. Their use does not mean any of them
              endorses Betterway Mortgages.
            </p>
          </div>
        </div>
      </section>

      {/* What a broker does: long-form, English only */}
      {c.intro && (
        <section className="holo-section" aria-labelledby="intro-title">
          <SwissReveal className="wrap">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div>
                <Head id="intro-title" eyebrow={c.intro.eyebrow} title={c.intro.title} />
                <dl className="mt-9 space-y-5 border-t border-[#e4dfd5] pt-7">
                  {c.intro.facts.map(([k, v]) => (
                    <div key={k} className="flex gap-4">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0e6954] text-white">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <div>
                        <dt className="font-display text-[15px] font-semibold text-[#070e1a]">{k}</dt>
                        <dd className="mt-0.5 text-[14px] text-[#4a5568]">{v}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="bw-prose">
                {c.intro.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </div>
            </div>
          </SwissReveal>
        </section>
      )}

      {/* Why Betterway */}
      <section className="holo-section holo-section--mint" aria-labelledby="why-title">
        <SwissReveal className="wrap">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <Head id="why-title" eyebrow={c.why.eyebrow} title={c.why.title} />
              <figure className="bw-photo-frame mt-8 aspect-[4/3]">
                <img
                  src={srcOf(PHOTOS.homeAdvisory)}
                  srcSet={srcSetOf(PHOTOS.homeAdvisory)}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  alt={PHOTOS.homeAdvisory.alt}
                  width={PHOTOS.homeAdvisory.width}
                  height={PHOTOS.homeAdvisory.height}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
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

      {/* Betterway vs going direct */}
      <section className="holo-section" aria-labelledby="vs-title">
        <SwissReveal className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="vs-title" className="holo-display-h3">{c.vs.title}</h2>
            <p className="holo-lead mt-3">{c.vs.sub}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
            <SpotlightCard className="p-8">
              <p className="flex items-center gap-2.5 font-display text-lg font-bold text-[#070e1a]">
                <img loading="lazy" decoding="async" src="/brand/icon.svg" alt="" width={28} height={28} className="h-7 w-7" />
                {c.vs.us}
              </p>
              <ul className="mt-6 space-y-3.5">
                {c.vs.usItems.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[15px] font-medium text-[#0b1320]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0e6954] text-white">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
            <SpotlightCard className="p-8 md:border-s md:!border-s-[#e4dfd5] md:rounded-none md:hover:rounded-[20px]">
              <p className="font-display text-lg font-bold text-[#4a5568]">{c.vs.direct}</p>
              <ul className="mt-6 space-y-3.5">
                {c.vs.directItems.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[15px] text-[#4a5568]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#efece5] text-[#8a94a3]">
                      <X size={12} strokeWidth={3} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </SwissReveal>
      </section>

      {/* Client reviews */}
      <section className="holo-section holo-section--sand" aria-labelledby="reviews-title">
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

      {/* Who we help: 21st.dev Feature Section (EN) / services list (other locales) */}
      {c.profiles ? (
        <section className="holo-section holo-section--mint" aria-labelledby="profiles-title">
          <SwissReveal className="wrap">
            <Head id="profiles-title" eyebrow={c.profiles.eyebrow} title={c.profiles.title} sub={c.profiles.sub} />
            <FeatureSection
              className="mt-10"
              label={c.profiles.title}
              pauseLabel={c.ui.pause}
              playLabel={c.ui.play}
              features={c.profiles.items.map((it) => {
                const Icon = profileIcons[it.id] ?? UserRound;
                return {
                  id: it.id,
                  title: it.title,
                  icon: <Icon aria-hidden />,
                  description: it.summary,
                  visual: (
                    <div className="flex h-full flex-col p-7 sm:p-9">
                      <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-bold tracking-[-0.025em] text-[#070e1a]">
                        {it.title}
                      </h3>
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
                      <Link
                        href={it.href}
                        className="group mt-auto inline-flex items-center gap-2 pt-7 text-[14px] font-semibold text-[#0e6954]"
                      >
                        {c.services.cta}: {it.title.toLowerCase()}
                        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
                      </Link>
                    </div>
                  ),
                };
              })}
            />
          </SwissReveal>
        </section>
      ) : (
      <section className="holo-section" aria-labelledby="services-title">
        <SwissReveal className="wrap">
          <Head id="services-title" eyebrow={c.services.eyebrow} title={c.services.title} />
          <ul className="bw-svc-list mt-10">
            {c.services.items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="bw-svc-row">
                  <h3 className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-[#070e1a]">{it.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#4a5568]">{it.body}</p>
                  <span className="bw-svc-row__go">
                    <span className="max-sm:hidden">{c.services.cta}</span>
                    <ArrowRight size={16} strokeWidth={2.2} className="rtl:rotate-180" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </SwissReveal>
      </section>
      )}

      {/* How it works: 21st.dev / Aceternity scroll-beam timeline (EN) / step band (other locales) */}
      {c.process ? (
        <section className="holo-section" aria-labelledby="process-title">
          <div className="wrap">
            <SwissReveal className="flex flex-wrap items-end justify-between gap-6">
              <Head id="process-title" eyebrow={c.process.eyebrow} title={c.process.title} sub={c.process.sub} />
              <Link href="/get-started" className="homy-btn bw-btn--sm">
                <span>{c.hero.ctaPrimary}</span>
                <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                  <ArrowRight size={13} strokeWidth={2.2} />
                </span>
              </Link>
            </SwissReveal>
            <div className="mt-12">
              <Timeline
                data={c.process.items.map((it) => ({
                  kicker: it.kicker,
                  title: it.title,
                  content: (
                    <div className="max-w-2xl pb-2">
                      <p className="text-[16px] leading-[1.75] text-[#3d4654]">{it.body}</p>
                      <ul className="mt-5 space-y-2.5">
                        {it.list.map((x) => (
                          <li key={x} className="flex items-start gap-3 text-[14.5px] text-[#0b1320]">
                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e4e0d6] text-[#0e6954]">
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
      ) : (
      <section className="holo-section holo-section--photo" aria-labelledby="steps-title">
        <SwissReveal className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Head id="steps-title" eyebrow={c.steps.eyebrow} title={c.steps.title} light />
            <Link href="/get-started" className="homy-btn homy-btn--white bw-btn--sm">
              <span>{c.hero.ctaPrimary}</span>
              <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                <ArrowRight size={13} strokeWidth={2.2} />
              </span>
            </Link>
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((it, i) => (
              <li key={it.title} className="bw-spot bw-spot--dark relative p-7">
                <span className="num grid h-10 w-10 place-items-center rounded-[11px] bg-[#d7b158] font-display text-sm font-bold text-[#070e1a]">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{it.body}</p>
              </li>
            ))}
          </ol>
        </SwissReveal>
      </section>
      )}

      {/* Buying costs worked example (EN) */}
      {c.costs && (
        <section className="holo-section holo-section--mint" aria-labelledby="costs-title">
          <SwissReveal className="wrap">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div>
                <Head id="costs-title" eyebrow={c.costs.eyebrow} title={c.costs.title} sub={c.costs.sub} />
                <p className="mt-6 max-w-md text-[13px] leading-relaxed text-[#5b6472]">{c.costs.note}</p>
              </div>
              <div className="overflow-hidden rounded-[18px] border border-[#e4dfd5] bg-[#fffefc]">
                <table className="w-full text-start text-[14.5px]">
                  <caption className="sr-only">{c.costs.title}</caption>
                  <thead>
                    <tr className="border-b border-[#e4dfd5] text-[11px] uppercase tracking-[0.12em] text-[#5b6472]">
                      <th scope="col" className="px-5 py-3.5 text-start font-semibold sm:px-7">{c.ui.costItem}</th>
                      <th scope="col" className="px-5 py-3.5 text-end font-semibold sm:px-7">{c.ui.costAmount}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {costRows.map(([label, basis, amount]) => (
                      <tr key={label} className="border-b border-[#e4dfd5] transition-colors hover:bg-[#f6f4ef]">
                        <th scope="row" className="px-5 py-4 text-start font-normal sm:px-7">
                          <span className="block font-semibold text-[#070e1a]">{label}</span>
                          <span className="mt-0.5 block text-[12.5px] text-[#5b6472]">{basis}</span>
                        </th>
                        <td className="num whitespace-nowrap px-5 py-4 text-end align-top font-semibold text-[#070e1a] sm:px-7">{fmt(amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#070e1a] text-white">
                      <th scope="row" className="px-5 py-5 text-start sm:px-7">
                        <span className="block font-display text-[16px] font-bold">{c.ui.costTotal}</span>
                        <span className="mt-0.5 block text-[12.5px] font-normal text-white/65">
                          {c.ui.costLoan.replace('{amount}', fmt(example.loan))}
                        </span>
                      </th>
                      <td className="num whitespace-nowrap px-5 py-5 text-end font-display text-[18px] font-bold text-[#f3d27a] sm:px-7 sm:text-[20px]">
                        {fmt(example.total)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </SwissReveal>
        </section>
      )}

      {/* Quick estimate */}
      <section id="calculator" className="holo-section" aria-label="Mortgage calculator">
        <SwissReveal className="wrap">
          <HoloMortgageCalc />
        </SwissReveal>
      </section>

      {/* Calculators carousel */}
      <section className="holo-section holo-section--mint" aria-labelledby="tools-title">
        <SwissReveal className="wrap">
          <Head id="tools-title" eyebrow={c.ui.tools.eyebrow} title={c.ui.tools.title} sub={c.ui.tools.sub} />
          <CardCarousel className="mt-10" label={c.ui.tools.title} prevLabel={c.ui.tools.prev} nextLabel={c.ui.tools.next}>
            {TOOLS.map((tool, i) => {
              const tr = locale === 'en' ? undefined : TOOL_I18N[tool.slug]?.[locale];
              return (
              <Link key={tool.slug} href={locale === 'ar' && tool.base === 'calculators' && AR_CALCS.includes(tool.slug) ? `/ar${toolHref(tool)}` : toolHref(tool)} className="bw-tile group h-full">
                <div>
                  <span className="num inline-grid h-9 min-w-9 place-items-center rounded-[10px] bg-[#070e1a] px-2 text-[12px] font-bold text-[#f3d27a]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 font-display text-[19px] font-bold leading-snug tracking-[-0.015em] text-[#070e1a]">
                    {locale === 'ar' ? tool.ar : (tr?.name ?? tool.name)}
                  </h3>
                  <p className="mt-2.5 line-clamp-4 text-[14px] leading-relaxed text-[#4a5568]">{tr?.blurb ?? tool.capsule}</p>
                </div>
                <span className="bw-tile__go self-end" aria-hidden="true">
                  <ArrowRight size={16} className="rtl:rotate-180" />
                </span>
              </Link>
              );
            })}
          </CardCarousel>
        </SwissReveal>
      </section>

      {/* Partner platforms */}
      <section className="holo-section holo-section--dark" aria-labelledby="suite-title">
        <div className="wrap space-y-14">
          {/* Part B: BetterHub & BetterCore Platform Infrastructure */}
          <div>
            <div className="max-w-3xl space-y-3">
              <span className="homy-tag homy-tag--light">
                <span className="homy-tag__ring" aria-hidden="true" />
                <span>{t.suite.eyebrow}</span>
              </span>
              <h2 id="suite-title" className="holo-display-h3 !text-white">
                {t.suite.heading}
              </h2>
              <p className="max-w-2xl text-[15.5px] leading-relaxed text-white/75">{t.suite.sub}</p>
            </div>

            <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-2">
              {/* BetterHub — For RERA Real Estate Agencies */}
              <div className="bw-spot bw-spot--dark flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-[8px] border border-white/14 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-white">
                      <Smartphone size={14} className="text-[#d7b158]" /> {t.suite.betterHubTag}
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#fcf1b7]">
                      {ext.suiteUi.hubPortalBadge}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {ext.suiteUi.hubItems.map(([title, sub], idx) => {
                      const Comp = hubIcons[idx];
                      return (
                        <div
                          key={title}
                          className="rounded-[12px] border border-white/10 bg-white/[0.03] px-3.5 py-3"
                        >
                          <Comp size={14} className="text-[#34dfac]" />
                          <p className="mt-1.5 font-display text-xs font-semibold text-white">{title}</p>
                          <p className="mt-0.5 text-[11px] text-white/70">{sub}</p>
                        </div>
                      );
                    })}
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-white">
                    {t.suite.betterHubTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">{t.suite.betterHubDesc}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <Link href="/hub" className="homy-btn homy-btn--white bw-btn--sm">
                    <span>{t.suite.betterHubCta}</span>
                    <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                      <ArrowRight size={13} strokeWidth={2.2} />
                    </span>
                  </Link>
                  <Link
                    href="/partners"
                    className="inline-flex h-10 items-center rounded-[10px] border border-white/20 px-4 text-xs font-semibold text-white transition hover:border-[#d7b158] hover:text-[#fcf1b7]"
                  >
                    {ext.suiteUi.hubSecondaryCta}
                  </Link>
                </div>
              </div>

              {/* BetterCore — Brokerage Operating Infrastructure */}
              <div className="bw-spot bw-spot--dark flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-[8px] border border-white/14 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-white">
                      <Cpu size={14} className="text-[#d7b158]" /> {t.suite.betterCoreTag}
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#fcf1b7]">
                      {ext.suiteUi.coreOsBadge}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {ext.suiteUi.coreItems.map(([title, sub], idx) => {
                      const Comp = coreIcons[idx];
                      return (
                        <div
                          key={title}
                          className="rounded-[12px] border border-white/10 bg-white/[0.03] px-3.5 py-3"
                        >
                          <Comp size={14} className="text-[#d7b158]" />
                          <p className="mt-1.5 font-display text-xs font-semibold text-white">{title}</p>
                          <p className="mt-0.5 text-[11px] text-white/70">{sub}</p>
                        </div>
                      );
                    })}
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-white">
                    {t.suite.betterCoreTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">{t.suite.betterCoreDesc}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <Link href={HUB.home} className="homy-btn homy-btn--white bw-btn--sm">
                    <span>{t.suite.betterCoreCta}</span>
                    <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                      <ArrowRight size={13} strokeWidth={2.2} />
                    </span>
                  </Link>
                  <Link
                    href={HUB.clientSignIn}
                    className="inline-flex h-10 items-center rounded-[10px] border border-white/20 px-4 text-xs font-semibold text-white transition hover:border-[#d7b158] hover:text-[#fcf1b7]"
                  >
                    {ext.suiteUi.coreSecondaryCta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six checks before a bank sees the file */}
      <section className="holo-section holo-section--sand" aria-labelledby="checks-title">
        <SwissReveal className="wrap">
          <Head id="checks-title" eyebrow={c.checks.eyebrow} title={c.checks.title} sub={c.checks.sub} />
          <ol className="mt-10 grid gap-px overflow-hidden rounded-[18px] border border-[#e4dfd5] bg-[#e4dfd5] sm:grid-cols-2 lg:grid-cols-3">
            {c.checks.items.map((it) => (
              <li key={it.title} className="bg-white/95 p-7">
                <h3 className="font-display text-lg font-bold leading-snug text-[#070e1a]">{it.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5568]">{it.body}</p>
              </li>
            ))}
          </ol>
        </SwissReveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="holo-section" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="homy-faq-grid">
            <div className="homy-faq-left">
              <span className="homy-tag">
                <span className="homy-tag__ring" aria-hidden="true" />
                <span>{c.faq.eyebrow}</span>
              </span>
              <h2 id="faq-title" className="holo-display-h3 mt-3.5">
                {c.faq.title}
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/get-started" className="homy-btn bw-btn--sm">
                  <span>{c.hero.ctaPrimary}</span>
                  <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                    <ArrowRight size={13} strokeWidth={2.2} />
                  </span>
                </Link>
                <a href={waLink()} rel="noopener" className="bw-wa-btn !h-[40px]">
                  <WhatsAppIcon size={16} brand />
                  {c.talk}
                </a>
              </div>
            </div>
            <HomyFaqAccordion faqs={c.faq.items} />
          </div>
        </div>
      </section>

      {beforeFinal}

      {/* Final CTA: 21st.dev dark gradient background, full-bleed, rotating hook */}
      <section aria-labelledby="final-cta-title" className="bw-final-cta">
        <GradientBackground className="!min-h-0">
          <div className="wrap pb-40 pt-24 text-center lg:pb-52 lg:pt-32">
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
      </section>
    </div>
  );
}
