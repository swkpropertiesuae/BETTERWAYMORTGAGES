'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, Play } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { EASE_SWISS, VideoBriefingModal } from '@/components/ui/MotionPrimitives';
import PropertyMatchmakerModal from '@/components/ecosystem/PropertyMatchmakerModal';
import FloatingDeviceMockups from '@/components/home/FloatingDeviceMockups';
import { HotOffersTrigger } from '@/components/HotOffersPopup';
import { TextWordFlip } from '@/components/ui/text-word-flip';
import { WordsStagger } from '@/components/ui/words-stagger';
import { BANKS } from '@/data/banks';
import { HOME_COPY } from '@/data/home-copy';
import DubaiSkylineArt from '@/components/home/DubaiSkylineArt';

const TRUST_LOGOS = ['emirates-nbd', 'fab', 'adcb', 'dib', 'hsbc']
  .map((k) => BANKS.find((b) => b.key === k))
  .filter((b): b is (typeof BANKS)[number] => Boolean(b));

/**
 * Band 1: copy on a light brand-glow canvas; product mockups in front of an illustrated
 * emerald panel (fine-line Dubai skyline, vector).
 */
export default function HomeHero() {
  const { locale, t, swiss } = useLocaleCurrency();
  const c = HOME_COPY[locale].hero;
  const reduce = useReducedMotion();
  const [videoOpen, setVideoOpen] = useState(false);
  const [matchmakerOpen, setMatchmakerOpen] = useState(false);

  return (
    <>
      <section className="bwh -mt-[80px] max-sm:-mt-[68px]" aria-labelledby="hero-title">
        <div className="holo-hero__inner">
          <div className="grid min-w-0 items-center gap-14 lg:grid-cols-[1fr_1.08fr] lg:gap-8 xl:gap-12">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SWISS }}
              className="min-w-0 max-w-[640px]"
            >
              <div className="mb-7 flex flex-wrap items-center gap-2">
                <span className="bw-hero-chip">
                  <span className="bw-live-dot" aria-hidden="true" />
                  <span>{t.hero.eiborLabel}</span>
                </span>
                <button type="button" onClick={() => setVideoOpen(true)} className="bw-hero-chip bw-hero-chip--interactive">
                  <Play size={11} fill="currentColor" className="text-[#0e6954]" />
                  <span>{t.hero.watchBriefing}</span>
                </button>
                <HotOffersTrigger label={t.hero.priorityDesk} variant="hero" />
              </div>

              {/* Static first line; the second line rolls through its phrases (same motion as the final CTA). */}
              <h1 id="hero-title" className="bwh-title font-display" aria-label={`${c.lead} ${c.words.join(' / ')}`}>
                <span className="block">
                  <WordsStagger text={c.lead} delay={0.12} />
                </span>
                <TextWordFlip words={c.words} duration={2600} className="bwh-title__flip block min-h-[1.08em]" />
              </h1>

              <p className="mt-6 max-w-xl text-[clamp(16px,1.25vw,18.5px)] leading-[1.65] text-[#334155]">
                {c.sub}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/get-started" className="homy-btn !h-[52px] !px-6">
                  <span>{c.ctaPrimary}</span>
                  <span className="homy-btn__disc" aria-hidden="true">
                    <span className="homy-btn__arrow-track">
                      <ArrowRight size={14} strokeWidth={2.2} />
                      <ArrowRight size={14} strokeWidth={2.2} />
                    </span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMatchmakerOpen(true)}
                  className="inline-flex h-[52px] cursor-pointer items-center gap-2 rounded-[12px] border border-[#d6dce5] bg-white/70 px-5 text-sm font-semibold text-[#070e1a] backdrop-blur-md transition hover:border-[#b08a2e] hover:bg-white"
                >
                  <Building2 size={15} className="text-[#b08a2e]" />
                  <span>{c.ctaSecondary}</span>
                </button>
              </div>

              {/* Trust row: lender logos + statutory proof points */}
              <div className="mt-10 border-t border-[#d6dce5] pt-7">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {TRUST_LOGOS.map((b) => (
                      <span key={b.key} className="bwh-logo" title={b.name}>
                        <img src={b.logo} alt={b.name} />
                      </span>
                    ))}
                  </div>
                  <p className="text-[13px] leading-snug text-[#4a5568]">
                    <b className="font-semibold text-[#070e1a]">24</b> {c.trust}
                  </p>
                </div>
                <dl className="mt-6 grid grid-cols-3 gap-4 max-sm:grid-cols-1 max-sm:gap-3">
                  {c.metrics.map(([figure, caption]) => (
                    <div key={figure} className="min-w-0">
                      <dt className="num font-display text-[22px] font-bold tracking-tight text-[#070e1a]">{figure}</dt>
                      <dd className="mt-1 text-[12px] leading-snug text-[#4a5568]">{caption}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <p className="mt-5 max-w-xl text-[11.5px] leading-relaxed text-[#5b6675]">{swiss.regulatoryMicro}</p>
            </motion.div>

            {/* Illustrated brand panel behind the product mockups. */}
            <div className="bwh-visual min-w-0 w-full">
              <div className="bwh-panel" aria-hidden="true">
                <DubaiSkylineArt className="bwh-panel__skyline" />
              </div>
              <FloatingDeviceMockups />
            </div>
          </div>
        </div>
      </section>

      <VideoBriefingModal open={videoOpen} onClose={() => setVideoOpen(false)} />
      <PropertyMatchmakerModal open={matchmakerOpen} onClose={() => setMatchmakerOpen(false)} />
    </>
  );
}
