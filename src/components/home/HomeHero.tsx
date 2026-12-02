'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import PropertyMatchmakerModal from '@/components/ecosystem/PropertyMatchmakerModal';
import { VideoBriefingModal } from '@/components/ui/MotionPrimitives';
import HeroPhoneFeed from '@/components/home/HeroPhoneFeed';
import { HOME_COPY } from '@/data/home-copy';
import { HeadlineRotator } from '@/components/ui/headline-rotator';

/**
 * Home hero: "Make UAE banks" with a rolling second line, one supporting line, two actions,
 * briefing film trigger and three facts. Beside it, a phone receiving notifications for each UAE mortgage stage.
 */
export default function HomeHero() {
  const { locale, t, swiss } = useLocaleCurrency();
  const copy = HOME_COPY[locale];
  const c = copy.hero;
  const facts = copy.experience?.facts ?? c.metrics;
  const [matchmakerOpen, setMatchmakerOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <section className="pm-hero -mt-[80px] max-sm:-mt-[68px]" aria-labelledby="hero-title">
        <div className="holo-hero__inner">
          <div className="grid min-w-0 items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-10 xl:gap-16">
            <div className="min-w-0 max-w-[620px]">
              <h1 id="hero-title" className="pm-hero__title" aria-label={`${c.lead} ${c.words[0]}`}>
                <span className="block">{c.lead}</span>
                <HeadlineRotator words={c.words} className="pm-hero__flip" />
              </h1>

              <p className="pm-hero__sub">{c.sub}</p>

              <div className="pm-hero__ctas mt-10 flex flex-wrap items-center gap-3">
                <Link href="/get-started" className="pm-btn pm-btn--primary">
                  {c.ctaPrimary}
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className="rtl:rotate-180" />
                </Link>
                <button type="button" onClick={() => setMatchmakerOpen(true)} className="pm-btn pm-btn--quiet">
                  {c.ctaSecondary}
                </button>
                <button type="button" onClick={() => setVideoOpen(true)} className="pm-film-trigger">
                  <span className="pm-film-trigger__dot" aria-hidden="true">
                    <Play size={11} fill="currentColor" />
                  </span>
                  <span>{t.hero.watchBriefing}</span>
                </button>
              </div>

              <dl className="pm-hero__facts">
                {facts.map(([figure, caption]) => (
                  <div key={figure}>
                    <dt className="num">{figure}</dt>
                    <dd>{caption}</dd>
                  </div>
                ))}
              </dl>

              <p className="pm-hero__legal">{swiss.regulatoryMicro}</p>
            </div>

            <div className="min-w-0 w-full">
              <HeroPhoneFeed />
            </div>
          </div>
        </div>
      </section>

      <PropertyMatchmakerModal open={matchmakerOpen} onClose={() => setMatchmakerOpen(false)} />
      <VideoBriefingModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
}
