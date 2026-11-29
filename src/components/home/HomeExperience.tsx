'use client';

import Link from 'next/link';
import { ArrowRight, Building2, Check, CheckCircle2, Cpu, Layers, ShieldCheck, Smartphone, X } from 'lucide-react';
import HomeHero from '@/components/home/HomeHero';
import { HomyFaqAccordion } from '@/components/home/HomySections';
import HoloMortgageCalc from '@/components/ecosystem/HoloMortgageCalc';
import LogoMarquee from '@/components/LogoMarquee';
import { SwissReveal } from '@/components/ui/MotionPrimitives';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { BANKS } from '@/data/banks';
import { HOME_COPY } from '@/data/home-copy';
import { EXECUTIVE_LEADERSHIP } from '@/data/team';
import { LICENCE, waLink } from '@/data/site';
import { DEVELOPERS } from '@/data/developers';
import { GOOGLE_REVIEWS_URL } from '@/data/reviews';
import ReviewsMarquee from '@/components/ReviewsMarquee';

function Head({ eyebrow, title, sub, id, light }: { eyebrow: string; title: string; sub?: string; id: string; light?: boolean }) {
  return (
    <div className="max-w-2xl space-y-3">
      <span className={`homy-tag ${light ? 'homy-tag--light' : ''}`}>
        <span className="homy-tag__ring" aria-hidden="true" />
        <span>{eyebrow}</span>
      </span>
      <h2 id={id} className={`holo-display-h3 ${light ? '!text-white' : ''}`}>
        {title}
      </h2>
      {sub && <p className={light ? 'text-[15.5px] leading-relaxed text-white/70' : 'holo-lead'}>{sub}</p>}
    </div>
  );
}

/**
 * Home: competitor-grade broker narrative. Promise -> 24-bank panel -> why us -> us vs direct ->
 * services -> how it works -> estimate -> partners -> FAQ -> CTA. Names the panel, never per-bank pricing.
 */
export default function HomeExperience() {
  const { t, ext, swiss, locale } = useLocaleCurrency();
  const c = HOME_COPY[locale];
  const hubIcons = [Smartphone, ShieldCheck, Building2, CheckCircle2] as const;
  const coreIcons = [Layers, ShieldCheck, Building2, CheckCircle2] as const;
  const whyIcons = ['01', '02', '03', '04'];

  return (
    <div className="holo-canvas">
      <HomeHero />

      {/* 24-bank panel */}
      <section aria-labelledby="banks-title" className="border-b border-[#e3e7ee] bg-white py-14 lg:py-16">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0e6954]">{c.banks.eyebrow}</p>
            <h2 id="banks-title" className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#070e1a]">
              {c.banks.title}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#4a5568]">{c.banks.sub}</p>
          </div>
          <div className="mt-9">
            <LogoMarquee
              label="24 licensed UAE banks on the Betterway Mortgages panel"
              items={BANKS.map((b) => ({ id: b.key, label: b.name, logo: b.logo, href: '/get-started' }))}
              speed={64}
            />
          </div>
          <dl className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-[#e3e7ee] bg-[#e3e7ee] sm:grid-cols-3 lg:grid-cols-5">
            {(
              [
                ['Panel banks', '24', 'Conventional and Islamic'],
                ['Emirates covered', '7', 'Dubai to Fujairah'],
                ['Advisory fee', 'AED 0', 'The bank pays us'],
                ['Languages', '6', 'Including Arabic and Russian'],
                ['Licensed since', '2023', `DET no. ${LICENCE.number}`],
              ] as const
            ).map(([k, v, note]) => (
              <div key={k} className="bg-white px-5 py-6 text-center max-lg:last:col-span-2 sm:max-lg:last:col-span-1">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4a5568]">{k}</dt>
                <dd className="mt-1.5 font-display text-2xl font-bold text-[#070e1a] num">{v}</dd>
                <dd className="mt-1 text-xs text-[#4a5568]">{note}</dd>
              </div>
            ))}
          </dl>
          <div className="mx-auto mt-12 max-w-5xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0e6954]">
              We finance homes from every major developer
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

      {/* Why Betterway */}
      <section className="holo-section" aria-labelledby="why-title">
        <SwissReveal className="wrap">
          <Head id="why-title" eyebrow={c.why.eyebrow} title={c.why.title} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.items.map((it, i) => (
              <div
                key={it.title}
                className="relative rounded-[18px] border border-[#e3e7ee] bg-white p-7 shadow-[0_1px_2px_rgba(7,14,26,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(7,14,26,0.35)]"
              >
                <span className="num font-mono text-[11px] font-semibold tracking-[0.14em] text-[#b08a2e]">{whyIcons[i]}</span>
                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#070e1a]">{it.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4a5568]">{it.body}</p>
              </div>
            ))}
          </div>
        </SwissReveal>
      </section>

      {/* Betterway vs going direct */}
      <section className="holo-section holo-section--mint" aria-labelledby="vs-title">
        <SwissReveal className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="vs-title" className="holo-display-h3">{c.vs.title}</h2>
            <p className="holo-lead mt-3">{c.vs.sub}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
            <div className="rounded-[20px] bg-[#070e1a] p-8 text-white shadow-[0_32px_70px_-34px_rgba(7,14,26,0.6)]">
              <p className="flex items-center gap-2.5 font-display text-lg font-bold">
                <img src="/brand/icon.png" alt="" width={28} height={28} className="h-7 w-7" />
                {c.vs.us}
              </p>
              <ul className="mt-6 space-y-3.5">
                {c.vs.usItems.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[15px] text-white/90">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#34dfac]/15 text-[#34dfac]">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[20px] border border-[#e3e7ee] bg-white p-8">
              <p className="font-display text-lg font-bold text-[#5b6675]">{c.vs.direct}</p>
              <ul className="mt-6 space-y-3.5">
                {c.vs.directItems.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[15px] text-[#5b6675]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f1f3f6] text-[#8a94a3]">
                      <X size={12} strokeWidth={3} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SwissReveal>
      </section>

      {/* Client reviews */}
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

      {/* Services */}
      <section className="holo-section" aria-labelledby="services-title">
        <SwissReveal className="wrap">
          <Head id="services-title" eyebrow={c.services.eyebrow} title={c.services.title} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.services.items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                className="group flex flex-col justify-between rounded-[18px] border border-[#e3e7ee] bg-white p-7 transition hover:border-[#070e1a]/30 hover:shadow-[0_24px_48px_-28px_rgba(7,14,26,0.35)]"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#070e1a]">{it.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4a5568]">{it.body}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e6954]">
                  {c.services.cta}
                  <ArrowRight size={14} className="transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </SwissReveal>
      </section>

      {/* How it works */}
      <section className="holo-section holo-section--dark" aria-labelledby="steps-title">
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
              <li key={it.title} className="relative rounded-[18px] border border-white/12 bg-[#0c1524] p-7">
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

      {/* Quick estimate */}
      <section id="calculator" className="holo-section" aria-label="Mortgage calculator">
        <SwissReveal className="wrap">
          <HoloMortgageCalc />
        </SwissReveal>
      </section>

      {/* Ex-bankers + partners */}
      <section className="holo-section holo-section--mint" aria-labelledby="suite-title">
        <div className="wrap space-y-14">
          {/* Compact Localized Dubai Executive Desk Preview Strip */}
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[18px] border border-[#e3e7ee] bg-[#f7f8fa] p-6 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3 rtl:space-x-reverse">
                {EXECUTIVE_LEADERSHIP.map((exec) => (
                  <img
                    key={exec.slug}
                    src={exec.portrait}
                    alt={exec.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full border-2 border-white object-cover object-top shadow-sm"
                  />
                ))}
              </div>
              <div className="max-w-xl">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0e6954]">
                  {swiss.leadershipBanner.eyebrow}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#070e1a] sm:text-lg">
                  {swiss.leadershipBanner.heading}
                </p>
                <p className="mt-0.5 text-xs text-[#4a5568]">{swiss.leadershipBanner.sub}</p>
              </div>
            </div>
            <Link href="/about-us" className="homy-btn bw-btn--sm">
              <span>{swiss.leadershipBanner.cta}</span>
              <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                <ArrowRight size={13} strokeWidth={2.2} />
              </span>
            </Link>
          </div>

          {/* Part B: BetterHub & BetterCore Platform Infrastructure */}
          <div>
            <div className="max-w-3xl space-y-3">
              <span className="homy-tag">
                <span className="homy-tag__ring" aria-hidden="true" />
                <span>{t.suite.eyebrow}</span>
              </span>
              <h2 id="suite-title" className="holo-display-h3">
                {t.suite.heading}
              </h2>
              <p className="max-w-2xl text-[15.5px] leading-relaxed text-[#4a5568]">{t.suite.sub}</p>
            </div>

            <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-2">
              {/* BetterHub — For RERA Real Estate Agencies */}
              <div className="flex h-full flex-col justify-between rounded-[20px] border border-white/12 bg-[#0c1524] p-7 transition hover:border-[#d7b158]/45">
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
                          className="rounded-[12px] border border-white/10 bg-[#070e1a] px-3.5 py-3"
                        >
                          <Comp size={14} className="text-[#34dfac]" />
                          <p className="mt-1.5 font-display text-xs font-semibold text-white">{title}</p>
                          <p className="mt-0.5 text-[11px] text-white/60">{sub}</p>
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
              <div className="flex h-full flex-col justify-between rounded-[20px] border border-white/12 bg-[#0c1524] p-7 transition hover:border-[#d7b158]/45">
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
                          className="rounded-[12px] border border-white/10 bg-[#070e1a] px-3.5 py-3"
                        >
                          <Comp size={14} className="text-[#d7b158]" />
                          <p className="mt-1.5 font-display text-xs font-semibold text-white">{title}</p>
                          <p className="mt-0.5 text-[11px] text-white/60">{sub}</p>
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
                  <Link href="/edge" className="homy-btn homy-btn--white bw-btn--sm">
                    <span>{t.suite.betterCoreCta}</span>
                    <span className="homy-btn__disc !h-6 !w-6" aria-hidden="true">
                      <ArrowRight size={13} strokeWidth={2.2} />
                    </span>
                  </Link>
                  <Link
                    href="/portal/login"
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

      {/* Live product: BetterCore case tracking */}
      <section className="holo-section" aria-labelledby="product-title">
        <div className="wrap">
          <Head
            id="product-title"
            eyebrow="BetterCore"
            title="Every case, every milestone, on one screen."
            sub="This is the system our team runs your mortgage on. Pre-approval, valuation, final offer and disbursal are tracked live, so nobody has to chase anybody for an update."
          />
          <div className="mt-10 grid items-end gap-6 lg:grid-cols-[1fr_260px]">
            <picture>
              <source type="image/avif" srcSet="/images/product/bettercore-desktop-1000.avif 1000w, /images/product/bettercore-desktop-2000.avif 2000w" sizes="(min-width: 1024px) 70vw, 100vw" />
              <img
                src="/images/product/bettercore-desktop-2000.webp"
                srcSet="/images/product/bettercore-desktop-1000.webp 1000w, /images/product/bettercore-desktop-2000.webp 2000w"
                sizes="(min-width: 1024px) 70vw, 100vw"
                alt="BetterCore dashboard showing the mortgage pipeline, approval rate, bank rate matrix and case progress from pre-approval to disbursal"
                width={2000}
                height={1116}
                loading="lazy"
                decoding="async"
                className="w-full rounded-[18px] border border-[#e3e7ee] shadow-[0_32px_70px_-40px_rgba(7,14,26,0.45)]"
              />
            </picture>
            <picture className="hidden lg:block">
              <source type="image/avif" srcSet="/images/product/bettercore-mobile-560.avif 560w, /images/product/bettercore-mobile-1116.avif 1116w" sizes="260px" />
              <img
                src="/images/product/bettercore-mobile-1116.webp"
                srcSet="/images/product/bettercore-mobile-560.webp 560w, /images/product/bettercore-mobile-1116.webp 1116w"
                sizes="260px"
                alt="BetterCore mobile view of the same case pipeline"
                width={1116}
                height={2000}
                loading="lazy"
                decoding="async"
                className="w-full rounded-[22px] border border-[#e3e7ee] shadow-[0_32px_70px_-40px_rgba(7,14,26,0.45)]"
              />
            </picture>
          </div>
          <p className="mt-4 text-xs text-[#6b7584]">Screens show sample data. Client details are never displayed publicly.</p>
        </div>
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
                <a href={waLink()} rel="noopener" className="homy-btn homy-btn--outline bw-btn--sm">
                  {c.talk}
                </a>
              </div>
            </div>
            <HomyFaqAccordion faqs={c.faq.items} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="wrap pb-20 pt-4" aria-labelledby="final-cta-title">
        <div className="relative overflow-hidden rounded-[28px] bg-[#070e1a] px-8 py-14 text-center shadow-[0_40px_90px_-40px_rgba(7,14,26,0.7)] sm:px-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(600px 300px at 85% 0%, rgba(215,177,88,0.22), transparent 60%), radial-gradient(520px 300px at 10% 100%, rgba(14,105,84,0.28), transparent 60%)',
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <img src="/brand/logo-horizontal-dark.png" alt="Betterway Mortgages" width={1400} height={459} className="mx-auto h-12 w-auto" />
            <h2 id="final-cta-title" className="mt-8 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              {c.final.title}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[16px] leading-relaxed text-white/72">{c.final.sub}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/get-started" className="homy-btn homy-btn--white !h-[52px] !px-6">
                <span>{c.hero.ctaPrimary}</span>
                <span className="homy-btn__disc" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={2.2} />
                </span>
              </Link>
              <a
                href={waLink()}
                rel="noopener"
                className="inline-flex h-[52px] items-center rounded-[12px] border border-white/25 px-6 text-sm font-semibold text-white transition hover:border-[#d7b158] hover:text-[#fcf1b7]"
              >
                {c.talk}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
