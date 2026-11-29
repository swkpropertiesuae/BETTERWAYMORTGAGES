'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, Calculator, Play } from 'lucide-react';
import { useBenchmark } from '@/components/StartupExperience';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { EASE_SWISS, VideoBriefingModal } from '@/components/ui/MotionPrimitives';
import PropertyMatchmakerModal from '@/components/ecosystem/PropertyMatchmakerModal';
import FloatingDeviceMockups from '@/components/home/FloatingDeviceMockups';
import { HotOffersTrigger } from '@/components/HotOffersPopup';
import { BANKS } from '@/data/banks';
import { buildHeroDossier } from '@/lib/hero-showcase';

const TRUST_LOGOS = ['emirates-nbd', 'fab', 'adcb', 'dib', 'hsbc']
  .map((k) => BANKS.find((b) => b.key === k))
  .filter((b): b is (typeof BANKS)[number] => Boolean(b));

/**
 * Band 1: light corporate hero. Editorial narrative on the left,
 * laptop + phone product showcase on the right.
 */
export default function HomeHero() {
  const { data } = useBenchmark();
  const { currency, formatCompact, t, swiss } = useLocaleCurrency();
  const reduce = useReducedMotion();
  const dossier = buildHeroDossier(data.latest.threeMonth);
  const [videoOpen, setVideoOpen] = useState(false);
  const [matchmakerOpen, setMatchmakerOpen] = useState(false);

  return (
    <>
      <section className="bwh -mt-[80px] max-sm:-mt-[68px]" aria-labelledby="hero-title">
        <div className="bwh-bg" aria-hidden="true" />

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
                  <strong className="num text-[#0e6954]">{dossier.eiborFormatted}</strong>
                </span>
                <button type="button" onClick={() => setVideoOpen(true)} className="bw-hero-chip bw-hero-chip--interactive">
                  <Play size={11} fill="currentColor" className="text-[#0e6954]" />
                  <span>{t.hero.watchBriefing}</span>
                </button>
                <HotOffersTrigger label={t.hero.priorityDesk} variant="hero" />
              </div>

              <h1 id="hero-title" className="bwh-title font-display">
                {t.hero.title}
              </h1>

              <p className="mt-6 max-w-xl text-[clamp(16px,1.25vw,18.5px)] leading-[1.65] text-[#4a5568]">
                {t.hero.subtitle}
                {currency !== 'AED' && (
                  <span className="ms-2 inline-flex items-center rounded-[7px] border border-[#d7b158]/50 bg-[#fbf6e8] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#7a5a14]">
                    ≤ {formatCompact(5_000_000)}
                  </span>
                )}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/get-started" className="homy-btn !h-[52px] !px-6">
                  <span>{t.hero.card1Title}</span>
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
                  className="inline-flex h-[52px] cursor-pointer items-center gap-2 rounded-[12px] border border-[#d6dce5] bg-white px-5 text-sm font-semibold text-[#070e1a] shadow-[0_1px_2px_rgba(7,14,26,0.06)] transition hover:border-[#070e1a]/40 hover:shadow-[0_8px_24px_-12px_rgba(7,14,26,0.25)]"
                >
                  <Building2 size={15} className="text-[#b08a2e]" />
                  <span>{t.hero.card2Title}</span>
                </button>
              </div>

              {/* Trust row: lender logos + statutory proof points */}
              <div className="mt-10 border-t border-[#e3e7ee] pt-7">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <div className="flex -space-x-2 rtl:space-x-reverse">
                    {TRUST_LOGOS.map((b) => (
                      <span key={b.key} className="bwh-logo" title={b.name}>
                        <img src={b.logo} alt={b.name} />
                      </span>
                    ))}
                  </div>
                  <p className="text-[13px] leading-snug text-[#4a5568]">
                    <b className="font-semibold text-[#070e1a]">{swiss.metrics[0][0]}</b> {swiss.metrics[0][1]}
                  </p>
                </div>
                <dl className="mt-6 grid grid-cols-3 gap-4 max-sm:grid-cols-1 max-sm:gap-3">
                  {swiss.metrics.slice(1).map(([figure, caption]) => (
                    <div key={figure} className="min-w-0">
                      <dt className="num font-display text-[22px] font-bold tracking-tight text-[#070e1a]">{figure}</dt>
                      <dd className="mt-1 text-[12px] leading-snug text-[#5b6675]">{caption}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#4a5568]">
                <a href="#calculator" className="inline-flex items-center gap-1.5 transition hover:text-[#070e1a]">
                  <Calculator size={13} className="text-[#0e6954]" />
                  <span>{t.hero.jumpCalc}</span>
                </a>
                <Link href="/rates/eibor-live-tracker" className="transition hover:text-[#070e1a]">
                  {t.hero.jumpEibor}
                </Link>
                <Link href="/hub" className="transition hover:text-[#070e1a]">
                  {t.hero.jumpHub}
                </Link>
              </div>

              <p className="mt-5 max-w-xl text-[11.5px] leading-relaxed text-[#6b7686]">{swiss.regulatoryMicro}</p>
            </motion.div>

            <div className="min-w-0 w-full">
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
