'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Play, X } from 'lucide-react';
import HomeHero from '@/components/home/HomeHero';
import EcosystemShowcase from '@/components/home/EcosystemShowcase';
import QuickEstimatorBand from '@/components/home/QuickEstimatorBand';
import { ComparisonMatrixBand, PartnerEcosystemBand } from '@/components/home/PartnerEcosystemBand';
import LatestInsightsBand from '@/components/home/LatestInsightsBand';
import LogoMarquee from '@/components/LogoMarquee';
import ReviewsMarquee from '@/components/ReviewsMarquee';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { BANKS } from '@/data/banks';
import { HOME_COPY } from '@/data/home-copy';
import { PHOTOS, srcOf, srcSetOf } from '@/data/images';
import { waLink } from '@/data/site';
import { GOOGLE_REVIEWS_URL } from '@/data/reviews';

/**
 * Home: editorial, ecosystem-led architecture.
 * Hero -> 24-bank panel -> Find it / Finance it (video + communities) -> Quick estimator ->
 * What we arrange -> Betterway vs direct -> Experience & film -> B2B ecosystem ->
 * How it works -> Reviews -> Latest insights -> Closing CTA.
 */
export default function HomeExperience() {
  const { locale, t } = useLocaleCurrency();
  const c = HOME_COPY[locale];
  const exp = c.experience;
  const [inlineFilm, setInlineFilm] = useState(false);

  return (
    <div className="holo-canvas pm-home">
      <HomeHero />

      {/* Lender panel */}
      <section aria-labelledby="banks-title" className="pm-panel">
        <div className="wrap">
          <h2 id="banks-title" className="pm-panel__title">
            {c.banks.title}
          </h2>
          <div className="mt-8">
            <LogoMarquee
              label="24 licensed UAE banks on the Betterway Mortgages panel"
              items={BANKS.map((b) => ({ id: b.key, label: b.name, logo: b.logo, href: '/get-started' }))}
              speed={64}
            />
          </div>
        </div>
      </section>

      {/* Find it. Finance it. Close it. — Ambient Dubai video + Interactive 4K communities */}
      <EcosystemShowcase />

      {/* Inline instant mortgage & DLD estimator */}
      <QuickEstimatorBand />

      {/* What we arrange */}
      <section className="pm-section" aria-labelledby="services-title">
        <div className="wrap pm-split">
          <div className="pm-split__head">
            <h2 id="services-title" className="pm-h2">
              {c.services.title}
            </h2>
            <Link href="/mortgages" className="pm-link mt-8">
              {locale === 'en' ? 'All mortgage types' : c.services.cta}
              <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </div>
          <ul className="pm-services">
            {c.services.items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="pm-service">
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                  <ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" className="pm-service__icon rtl:-scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Betterway vs going direct comparison matrix */}
      <ComparisonMatrixBand />

      {/* Experience & inline Betterway explainer film */}
      {exp && (
        <section className="pm-dark" aria-labelledby="experience-title">
          <div className="wrap pm-exp">
            <div className="pm-exp__copy">
              <h2 id="experience-title" className="pm-h2 pm-h2--light">
                {exp.title}
              </h2>
              <p className="pm-exp__body">{exp.body}</p>
              <dl className="pm-exp__facts">
                {exp.reach.map(([figure, caption]) => (
                  <div key={figure}>
                    <dt className="num">{figure}</dt>
                    <dd>{caption}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link href="/our-underwriters" className="pm-btn pm-btn--light">
                  {exp.cta}
                  <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                </Link>
                <button
                  type="button"
                  onClick={() => setInlineFilm((v) => !v)}
                  className="pm-btn pm-btn--outline-light"
                >
                  {inlineFilm ? <X size={15} aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}
                  {inlineFilm ? (locale === 'ar' ? 'إغلاق الفيديو' : 'Back to photo') : t.hero.watchBriefing}
                </button>
              </div>
            </div>

            <figure className="pm-exp__photo relative">
              {inlineFilm ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  poster="/video/betterway-explainer.jpg"
                  className="h-full w-full bg-[#0a1a2c] object-cover"
                >
                  <source src="/video/betterway-explainer.webm" type="video/webm" />
                  <source src="/video/betterway-explainer.mp4" type="video/mp4" />
                </video>
              ) : (
                <>
                  <img
                    src={srcOf(PHOTOS.homeAdvisory)}
                    srcSet={srcSetOf(PHOTOS.homeAdvisory)}
                    sizes="(min-width: 1024px) 620px, 100vw"
                    alt={PHOTOS.homeAdvisory.alt}
                    width={PHOTOS.homeAdvisory.width}
                    height={PHOTOS.homeAdvisory.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <button
                    type="button"
                    onClick={() => setInlineFilm(true)}
                    aria-label={t.hero.watchBriefing}
                    className="pm-exp__play"
                  >
                    <span className="pm-exp__play-orb" aria-hidden="true">
                      <Play size={18} fill="currentColor" />
                    </span>
                    <span>{t.hero.watchBriefing}</span>
                  </button>
                </>
              )}
            </figure>
          </div>
        </section>
      )}

      {/* Dual B2B Ecosystem: BetterHub & BetterCore */}
      <PartnerEcosystemBand />

      {/* How it works */}
      <section className="pm-section pm-section--tint" aria-labelledby="steps-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="steps-title" className="pm-h2">
              {c.steps.title}
            </h2>
            <Link href="/get-started" className="pm-btn pm-btn--primary">
              {c.hero.ctaPrimary}
              <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </div>
          <ol className="pm-steps">
            {c.steps.items.map((it, i) => (
              <li key={it.title}>
                <span className="pm-steps__n num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Client reviews */}
      <section className="pm-section" aria-labelledby="reviews-title">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <h2 id="reviews-title" className="pm-h2">
            {c.reviews.title}
          </h2>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="pm-link">
            {c.reviews.cta}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-10">
          <ReviewsMarquee />
        </div>
      </section>

      {/* Latest Dubai mortgage insights & guides */}
      <LatestInsightsBand />

      {/* Closing call to action */}
      <section aria-labelledby="final-cta-title" className="pm-close">
        <div className="wrap pm-close__inner">
          <h2 id="final-cta-title" className="pm-close__title">
            {c.final.title}
          </h2>
          <p className="pm-close__sub">{c.final.sub}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/get-started" className="pm-btn pm-btn--light">
              {c.hero.ctaPrimary}
              <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
            </Link>
            <a href={waLink()} rel="noopener" className="pm-btn pm-btn--outline-light">
              <WhatsAppIcon size={17} brand />
              {c.talk}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
