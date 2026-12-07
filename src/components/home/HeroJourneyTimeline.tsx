'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { EASE_SWISS } from '@/components/ui/MotionPrimitives';
import type { JourneyCopy, JourneyIconKey } from '@/data/home-journey';
import type { LocaleCode } from '@/data/i18n';

/** Short milestone labels shown on the timeline rail, one per journey step. */
const SHORT: Record<LocaleCode, Record<JourneyIconKey, string>> = {
  en: { check: 'Eligibility', compare: 'Compare', approve: 'Pre-approval', offer: 'Offer', keys: 'Keys' },
  ar: { check: 'الأهلية', compare: 'المقارنة', approve: 'الموافقة', offer: 'العرض', keys: 'المفاتيح' },
  ru: { check: 'Проверка', compare: 'Сравнение', approve: 'Одобрение', offer: 'Оферта', keys: 'Ключи' },
  zh: { check: '资格', compare: '对比', approve: '预批', offer: '要约', keys: '交钥匙' },
  fr: { check: 'Éligibilité', compare: 'Comparer', approve: 'Pré-accord', offer: 'Offre', keys: 'Clés' },
  es: { check: 'Elegibilidad', compare: 'Comparar', approve: 'Preaprobación', offer: 'Oferta', keys: 'Llaves' },
};

const CTA: Record<LocaleCode, string> = {
  en: 'Explore this step',
  ar: 'اكتشف هذه الخطوة',
  ru: 'Подробнее о шаге',
  zh: '了解此步骤',
  fr: 'Découvrir l’étape',
  es: 'Ver este paso',
};

const STEP_MEDIA: Record<JourneyIconKey, { img: string; href: string }> = {
  check: { img: '/images/conference-room', href: '/get-started' },
  compare: { img: '/images/downtown-night', href: '/rates' },
  approve: { img: '/images/page-masthead-night', href: '/apply' },
  offer: { img: '/images/marina-towers', href: '/services' },
  keys: { img: '/images/penthouse-living', href: '/handover' },
};

type Props = {
  journey: JourneyCopy;
  locale: LocaleCode;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
};

/**
 * Contour-style milestone timeline for the home hero: a rail of journey milestones with a sliding
 * brass ribbon and marker, and a feature card that changes with the active step. Autoplays and
 * pauses on hover or focus; arrow keys move between milestones.
 */
export default function HeroJourneyTimeline({ journey, locale, autoPlay = true, interval = 4800, className = '' }: Props) {
  const reduce = useReducedMotion();
  const steps = journey.steps;
  const n = steps.length;
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const playing = autoPlay && !reduce && !paused;

  const go = useCallback(
    (next: number, forceDir?: number) => {
      const idx = (next + n) % n;
      setDir(forceDir ?? (idx >= active ? 1 : -1));
      setActive(idx);
    },
    [n, active],
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => go(active + 1, 1), interval);
    return () => window.clearTimeout(id);
  }, [playing, active, interval, go]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const rtl = locale === 'ar';
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = active + (rtl ? -1 : 1);
    else if (e.key === 'ArrowLeft') next = active + (rtl ? 1 : -1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next === null) return;
    e.preventDefault();
    const idx = (next + n) % n;
    go(idx);
    tabRefs.current[idx]?.focus();
  };

  const step = steps[active];
  const media = STEP_MEDIA[step.id];
  const center = ((active + 0.5) / n) * 100;
  const short = SHORT[locale];

  return (
    <div
      className={`hjt ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <p className="hjt__title">{journey.title}</p>

      <div className="hjt__rail-wrap">
        <div
          className="hjt__tabs"
          role="tablist"
          aria-label={journey.title}
          onKeyDown={onKey}
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`hjt-tab-${s.id}`}
                aria-selected={on}
                aria-controls="hjt-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => go(i)}
                className={`hjt__tab ${on ? 'is-on' : ''}`}
              >
                {on && (
                  <motion.span
                    layoutId="hjt-pill"
                    className="hjt__pill"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="hjt__num num">{String(i + 1).padStart(2, '0')}</span>
                <span className="hjt__label">{short[s.id]}</span>
              </button>
            );
          })}
        </div>

        {/* The rail: a hairline, a brass ribbon up to the active milestone and a marker dot */}
        <div className="hjt__rail" aria-hidden="true">
          <motion.span
            className="hjt__ribbon"
            initial={false}
            animate={{ width: `${center}%` }}
            transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE_SWISS }}
          />
          {steps.map((s, i) => (
            <span
              key={s.id}
              className={`hjt__tick ${i <= active ? 'is-past' : ''}`}
              style={{ insetInlineStart: `${((i + 0.5) / n) * 100}%` }}
            />
          ))}
          <motion.span
            className="hjt__dot"
            initial={false}
            animate={{ insetInlineStart: `${center}%` }}
            transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE_SWISS }}
          />
          {playing && (
            <span
              key={`${active}-p`}
              className="hjt__progress"
              style={{
                insetInlineStart: `${center}%`,
                width: `${Math.min(100 / n, 100 - center)}%`,
                animationDuration: `${interval}ms`,
              }}
            />
          )}
        </div>
      </div>

      <div className="hjt__stage" id="hjt-panel" role="tabpanel" aria-labelledby={`hjt-tab-${step.id}`}>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.article
            key={step.id}
            custom={dir}
            className="hjt__card"
            variants={{
              enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 36, scale: reduce ? 1 : 0.985 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -36, scale: reduce ? 1 : 0.985 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0 : 0.55, ease: EASE_SWISS }}
          >
            <div className="hjt__media">
              <picture>
                <source type="image/avif" srcSet={`${media.img}-1280.avif`} />
                <img src={`${media.img}-1280.webp`} alt="" width={1280} height={720} loading="lazy" decoding="async" />
              </picture>
              <span className="hjt__chip num">
                {journey.labels.step} {String(active + 1).padStart(2, '0')} {journey.labels.of} {String(n).padStart(2, '0')}
              </span>
            </div>
            <div className="hjt__body">
              <p className="hjt__kicker">{short[step.id]}</p>
              <h3 className="hjt__heading font-display">{step.title}</h3>
              <p className="hjt__text">{step.body}</p>
              <Link href={media.href} className="hjt__link">
                <span>{CTA[locale]}</span>
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" className="rtl:-scale-x-100" />
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
