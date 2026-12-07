'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { EASE_SWISS, VideoBriefingModal } from '@/components/ui/MotionPrimitives';
import PropertyMatchmakerModal from '@/components/ecosystem/PropertyMatchmakerModal';
import HeroOfferDesk from '@/components/home/HeroOfferDesk';
import { REVIEWS, GOOGLE_REVIEWS_URL } from '@/data/reviews';
import { LICENCE } from '@/data/site';
import { HeadlineRotator } from '@/components/ui/headline-rotator';
import { HOME_COPY } from '@/data/home-copy';
import type { LocaleCode } from '@/data/i18n';
import { buildSrcSet, MORNING_SCENES, nextSceneIndex } from '@/lib/hero-showcase';

// Silky cinematic hold + long overlapping dissolve across 5 iconic 8K Dubai scenes.
const SCENE_HOLD_MS = 8500;

const HERO_EYEBROW: Record<LocaleCode, string> = {
  en: 'More than mortgages · 24 UAE banks',
  ar: 'أكثر من مجرد تمويل · 24 بنكاً في الإمارات',
  ru: 'Больше чем ипотека · 24 банка ОАЭ',
  zh: '不止于按揭 · 24家阿联酋持牌银行',
  fr: 'Bien plus qu’un prêt · 24 banques EAU',
  es: 'Más que hipotecas · 24 bancos en EAU',
};

/** Proof under the CTAs and along the bottom rail: only facts we can show in writing. */
const PROOF: Record<LocaleCode, { review: string; facts: [string, string][]; licence: string }> = {
  en: { review: 'Google review', facts: [['AED 0', 'broker fee'], ['24', 'licensed banks'], ['Islamic', '& conventional']], licence: 'Licensed mortgage broker' },
  ar: { review: 'مراجعة Google', facts: [['0 درهم', 'رسوم وساطة'], ['24', 'بنكاً مرخصاً'], ['إسلامي', 'وتقليدي']], licence: 'وسيط تمويل عقاري مرخّص' },
  ru: { review: 'Отзыв Google', facts: [['0 AED', 'комиссия'], ['24', 'банка ОАЭ'], ['Исламское', 'и классическое']], licence: 'Лицензированный брокер' },
  zh: { review: 'Google 评价', facts: [['0 迪拉姆', '咨询费'], ['24', '家持牌银行'], ['伊斯兰', '与传统融资']], licence: '持牌按揭经纪' },
  fr: { review: 'Avis Google', facts: [['0 AED', 'de frais'], ['24', 'banques agréées'], ['Islamique', '& conventionnel']], licence: 'Courtier agréé' },
  es: { review: 'Reseña de Google', facts: [['0 AED', 'de comisión'], ['24', 'bancos licenciados'], ['Islámica', 'y convencional']], licence: 'Bróker con licencia' },
};
const HERO_QUOTE = REVIEWS[0];

const HERO_SUB_COMPACT: Record<LocaleCode, string> = {
  en: 'Independent Dubai mortgage advisory comparing written offers across 24 licensed UAE banks — AED 0 broker fee.',
  ar: 'وساطة تمويل عقاري مستقلة في دبي تقارن العروض المكتوبة من 24 بنكاً مرخصاً في الإمارات — برسوم وساطة 0 درهم.',
  ru: 'Независимый ипотечный брокер в Дубае: сравниваем письменные предложения 24 банков ОАЭ — комиссия 0 AED.',
  zh: '迪拜独立按揭顾问，横向对比24家阿联酋持牌银行书面报价，全程协助至过户，咨询费 0 迪拉姆。',
  fr: 'Courtier indépendant à Dubaï : nous comparons les offres écrites de 24 banques agréées aux EAU — 0 AED de frais.',
  es: 'Bróker hipotecario independiente en Dubái: comparamos ofertas escritas de 24 bancos en EAU — 0 AED de comisión.',
};

/**
 * Home hero: NexaHome-inspired architectural rounded cinema frame with sculpted top-corner ears,
 * keeping the last deployment's rolling two-line headline ("Make UAE banks / compete for you."),
 * paired with an interactive offer desk (live CBUAE EIBOR, CBUAE loan caps, monthly payment and cash to close),
 * a verbatim Google review and a proof rail, over a cinematic reel of Dubai landmarks.
 */
export default function HomeHero() {
  const { locale, t } = useLocaleCurrency();
  const c = HOME_COPY[locale].hero;
  const reduce = useReducedMotion();
  const [videoOpen, setVideoOpen] = useState(false);
  const [matchmakerOpen, setMatchmakerOpen] = useState(false);
  const [scene, setScene] = useState(0);
  const [mounted, setMounted] = useState(1);

  useEffect(() => {
    if (reduce) return;
    // Warm frames 2..5 shortly after first paint so the 8K crossfade never stutters.
    const warm = window.setTimeout(() => setMounted(MORNING_SCENES.length), 1800);
    const id = window.setInterval(() => setScene((cur) => nextSceneIndex(cur, MORNING_SCENES.length)), SCENE_HOLD_MS);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(warm);
    };
  }, [reduce]);

  const selectScene = (idx: number) => {
    setMounted(MORNING_SCENES.length);
    setScene(idx);
  };

  const current = MORNING_SCENES[scene];
  const proof = PROOF[locale];

  return (
    <>
      <section className="nxh-stage -mt-[80px] max-sm:-mt-[68px]" aria-labelledby="hero-title">
        <div className="nxh-card">
          {/* Sculpted top-left & top-right concave paper ears matching the NexaHome header silhouette */}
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

          {/* 8K Cinematic Dubai Landmark Background Reel */}
          <div className="nxh-bg" aria-hidden="true">
            {MORNING_SCENES.slice(0, mounted).map((s, i) => (
              <picture key={s.id} className="nxh-frame" data-active={i === scene} data-i={i}>
                <source type="image/avif" srcSet={buildSrcSet(s, 'avif')} sizes="100vw" />
                <source type="image/webp" srcSet={buildSrcSet(s, 'webp')} sizes="100vw" />
                <img
                  src={`${s.base}-2048.webp`}
                  alt=""
                  width={s.maxW}
                  height={s.maxH}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </picture>
            ))}
          </div>

          {/* Midnight-navy & emerald twilight atmosphere guaranteeing 100% legible text over every 8K landmark */}
          <div className="nxh-mist" aria-hidden="true" />

          {/* Foreground 2-Column Editorial Hero + Interactive Betterway Feature Orbit */}
          <div className="holo-hero__inner nxh-inner">
            <div className="nxh-grid">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_SWISS }}
                className="nxh-copy"
              >
                <p className="nxh-eyebrow">
                  <span>{HERO_EYEBROW[locale]}</span>
                  <span className="nxh-eyebrow__rule" aria-hidden="true" />
                </p>

                {/* Preserves exact rolling two-line headline from the last deployment */}
                <h1 id="hero-title" className="nxh-title font-display" aria-label={`${c.lead} ${c.words[0]}`}>
                  <span className="block">{c.lead}</span>
                  <HeadlineRotator words={c.words} className="nxh-hero__flip" />
                </h1>

                <p className="nxh-sub">{HERO_SUB_COMPACT[locale]}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/get-started" className="nxh-cta">
                    <span>{c.ctaPrimary}</span>
                    <span className="nxh-cta__disc" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={2.2} className="rtl:-scale-x-100" />
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setMatchmakerOpen(true)}
                    className="nxh-cta-ghost"
                  >
                    {c.ctaSecondary}
                  </button>

                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    aria-label={t.hero.watchBriefing}
                    title={t.hero.watchBriefing}
                    className="nxh-play-btn"
                  >
                    <Play size={13} fill="currentColor" aria-hidden="true" />
                  </button>
                </div>

                <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="nxh-quote">
                  <span className="nxh-quote__mark" aria-hidden="true">“</span>
                  <span className="nxh-quote__text" lang="en" dir="ltr">…secured a much better rate than my own bank offered.</span>
                  <span className="nxh-quote__by">
                    {HERO_QUOTE.name} · {proof.review}
                  </span>
                </a>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.1, ease: EASE_SWISS }}
                className="nxh-visual flex justify-center lg:justify-end"
              >
                <HeroOfferDesk key={locale} locale={locale} />
              </motion.div>
            </div>

            <div className="nxh-rail">
            <ul className="nxh-facts">
              {proof.facts.map(([k, v]) => (
                <li key={k}>
                  <strong>{k}</strong>
                  <span>{v}</span>
                </li>
              ))}
              <li>
                <strong className="num">DET {LICENCE.number}</strong>
                <span>{proof.licence}</span>
              </li>
            </ul>
            {/* Discreet 8K Iconic Dubai Landmark Switcher */}
            <div className="nxh-reel" role="region" aria-label="Dubai landmark showcase">
              <span className="nxh-reel__label">
                <span className="num font-semibold text-[#fad04e]">{current.code}</span>
                <span className="opacity-40" aria-hidden="true">/</span>
                <span>{locale === 'ar' ? current.labelAr : current.label}</span>
              </span>
              <div className="nxh-reel__dots" role="tablist" aria-label="Select Dubai landmark">
                {MORNING_SCENES.map((s, idx) => {
                  const active = idx === scene;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={locale === 'ar' ? s.labelAr : s.label}
                      onClick={() => selectScene(idx)}
                      className={`nxh-reel__seg ${active ? 'is-on' : ''}`}
                    >
                      <span
                        key={`${scene}-${idx}`}
                        className="nxh-reel__fill"
                        style={active && !reduce ? { animationDuration: `${SCENE_HOLD_MS}ms` } : undefined}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            </div>
          </div>
        </div>
      </section>

      <VideoBriefingModal open={videoOpen} onClose={() => setVideoOpen(false)} />
      <PropertyMatchmakerModal open={matchmakerOpen} onClose={() => setMatchmakerOpen(false)} />
    </>
  );
}
