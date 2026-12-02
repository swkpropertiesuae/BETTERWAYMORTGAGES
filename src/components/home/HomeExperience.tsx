'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HomeHero from '@/components/home/HomeHero';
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
 * Home: a short, brand-led page. Hero -> lender panel -> what we arrange -> experience ->
 * how it works -> reviews -> closing call to action. Detailed guidance lives on the inner pages
 * each service links to; the home page states what we do and how to start.
 */
export default function HomeExperience() {
  const { locale } = useLocaleCurrency();
  const c = HOME_COPY[locale];
  const exp = c.experience;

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

      {/* Experience */}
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
              <Link href="/our-underwriters" className="pm-btn pm-btn--light mt-10">
                {exp.cta}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>
            <figure className="pm-exp__photo">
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
            </figure>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="pm-section" aria-labelledby="steps-title">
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
      <section className="pm-section pm-section--tint" aria-labelledby="reviews-title">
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
