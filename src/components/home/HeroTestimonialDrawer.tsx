'use client';

import { Fragment, useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { motion, type PanInfo } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import type { LocaleCode } from '@/data/i18n';
import { GOOGLE_REVIEWS_URL } from '@/data/reviews';

type DrawerCard = {
  id: string;
  num: string;
  name: string;
  initials: string;
  category: string;
  role: string;
  /** Verbatim public Google review excerpt from src/data/reviews.ts; **phrase** renders highlighted. */
  quote: string;
  /** Brand-derived gradient card surface matching public/brand/icon.svg. */
  surface: string;
  /** Seamless solid top-edge match for the die-cut folder tab. */
  tabBg: string;
  ink: string;
  starColor: string;
  dotColor: string;
  isDark?: boolean;
};

/**
 * Eight verbatim Betterway Mortgages public Google reviews (matching src/data/reviews.ts),
 * styled exclusively in Betterway's official logo palette (Emerald #0E9E77/#065E49,
 * Sovereign Gold #f3d27a/#DDA222/#8A5C0C, Gloss Obsidian #070E1A, Architectural Ivory #fffefc).
 */
const BASE_CARDS: DrawerCard[] = [
  {
    id: 'vamsi',
    num: '01',
    name: 'Vamsi R.',
    initials: 'VR',
    category: 'Better Rate Secured',
    role: 'Dubai Home Buyer',
    quote:
      'The mortgage process in Dubai felt overwhelming, but he made it incredibly simple. He was proactive, always available on WhatsApp to answer my questions, and **secured a much better rate** than my own bank offered.',
    surface: 'linear-gradient(150deg, #f7d56e 0%, #dda222 100%)',
    tabBg: '#f3cf62',
    ink: '#070e1a',
    starColor: '#070e1a',
    dotColor: '#0e6954',
  },
  {
    id: 'momin',
    num: '02',
    name: 'Momin M.',
    initials: 'MM',
    category: 'Transparent Advisory',
    role: 'UAE Mortgage Client',
    quote:
      'They never overpromised anything or gave me false expectations about the banks or their procedures. Every step was clearly explained… It was about having **people I could trust**.',
    surface: 'linear-gradient(150deg, #109b75 0%, #055844 100%)',
    tabBg: '#0e8f6b',
    ink: '#ffffff',
    starColor: '#f3d27a',
    dotColor: '#f3d27a',
    isDark: true,
  },
  {
    id: 'danish',
    num: '03',
    name: 'Danish A.',
    initials: 'DA',
    category: 'Zero Broker Fee',
    role: 'Pre-Approval to Keys',
    quote:
      'They have done excellent job from securing pre approvals to finalizing everything with step by step guidance n support. Cherry on top **‘at Zero Cost’**.',
    surface: 'linear-gradient(150deg, #fdfcf9 0%, #efe9da 100%)',
    tabBg: '#fbf9f4',
    ink: '#070e1a',
    starColor: '#b57d1e',
    dotColor: '#0e6954',
  },
  {
    id: 'bilal',
    num: '04',
    name: 'Bilal A.',
    initials: 'BA',
    category: 'Tailored Structuring',
    role: 'Dubai Home Buyer',
    quote:
      "Mortgage applications can vary greatly depending on the bank and your profile, and mine wasn't the simplest case; **but they handled it with care**.",
    surface: 'linear-gradient(150deg, #182336 0%, #070e1a 100%)',
    tabBg: '#151f30',
    ink: '#f8fafc',
    starColor: '#f3d27a',
    dotColor: '#1df0b6',
    isDark: true,
  },
  {
    id: 'prajith',
    num: '05',
    name: 'Prajith P.',
    initials: 'PP',
    category: 'Credit Policy Match',
    role: 'Non-Listed Employer',
    quote:
      'Your guidance throughout the entire process—from the initial steps to the final approval—was **incredibly helpful and reassuring**… there were many issues with my salary credits and company was not listed.',
    surface: 'linear-gradient(150deg, #095645 0%, #032d23 100%)',
    tabBg: '#084e3e',
    ink: '#ffffff',
    starColor: '#f3d27a',
    dotColor: '#1df0b6',
    isDark: true,
  },
  {
    id: 'anton',
    num: '06',
    name: 'Anton K.',
    initials: 'AK',
    category: 'Dedicated Advisor',
    role: 'Dubai Mortgage Client',
    quote:
      'I have had experience with other companies before. [My adviser] stands out for her **impeccable attention to detail** and willingness to help. The big difference is that she is always there for you.',
    surface: 'linear-gradient(150deg, #f8eccb 0%, #e5cd92 100%)',
    tabBg: '#f4e6bf',
    ink: '#070e1a',
    starColor: '#8a5c0c',
    dotColor: '#0e6954',
  },
  {
    id: 'rohan',
    num: '07',
    name: 'Rohan M.',
    initials: 'RM',
    category: 'End-to-End Support',
    role: 'UAE Property Buyer',
    quote:
      'He kept me updated at every step, patiently answered all my questions, and made what could have been a stressful process **smooth and hassle-free**.',
    surface: 'linear-gradient(150deg, #b8811f 0%, #7d5009 100%)',
    tabBg: '#b07a1b',
    ink: '#fffdf7',
    starColor: '#fff2b8',
    dotColor: '#fff2b8',
    isDark: true,
  },
  {
    id: 'farooq',
    num: '08',
    name: 'Farooq M.',
    initials: 'FM',
    category: 'Transfer to Signing',
    role: 'Dubai Home Buyer',
    quote:
      'You do not need to do anything, sit and relax they will do all the work. Starting from **initial mortgage approval till the final signing**.',
    surface: 'linear-gradient(150deg, #daf0e8 0%, #b7ddd0 100%)',
    tabBg: '#d2ece3',
    ink: '#05261e',
    starColor: '#0e6954',
    dotColor: '#0e6954',
  },
];

const ARABIC_LEAD_CARD: DrawerCard = {
  id: 'hemat-ar',
  num: '01',
  name: 'همت م.',
  initials: 'هم',
  category: 'تقييم موثّق · جوجل',
  role: 'عميل تمويل عقاري · دبي',
  quote: 'تهتم الشركه بعملاءها **وتحافظ علي ارضائهم** وتتوفر لديهم كل المميزات للتعامل',
  surface: 'linear-gradient(150deg, #f7d56e 0%, #dda222 100%)',
  tabBg: '#f3cf62',
  ink: '#070e1a',
  starColor: '#070e1a',
  dotColor: '#0e6954',
};

type DrawerUiCopy = {
  regionLabel: string;
  plateTitle: string;
  plateSub: string;
  verifiedLabel: string;
  nextLabel: string;
  showPrefix: string;
};

const DRAWER_COPY: Record<LocaleCode, DrawerUiCopy> = {
  en: {
    regionLabel: 'Betterway Mortgages client reviews vault drawer',
    plateTitle: 'Client Reviews',
    plateSub: 'BETTERWAY · GOOGLE',
    verifiedLabel: 'Google',
    nextLabel: 'Pull vault handle for next client review',
    showPrefix: 'Show review from',
  },
  ar: {
    regionLabel: 'خزنة تقييمات عملاء Betterway للتمويل العقاري',
    plateTitle: 'آراء العملاء',
    plateSub: 'BETTERWAY · جوجل',
    verifiedLabel: 'جوجل',
    nextLabel: 'عرض التقييم التالي',
    showPrefix: 'عرض تقييم',
  },
  ru: {
    regionLabel: 'Отзывы клиентов Betterway Mortgages',
    plateTitle: 'Отзывы клиентов',
    plateSub: 'BETTERWAY · GOOGLE',
    verifiedLabel: 'Google',
    nextLabel: 'Показать следующий отзыв',
    showPrefix: 'Показать отзыв',
  },
  zh: {
    regionLabel: 'Betterway 按揭客户评价档案柜',
    plateTitle: '客户评价',
    plateSub: 'BETTERWAY · GOOGLE',
    verifiedLabel: 'Google',
    nextLabel: '切换下一条客户评价',
    showPrefix: '查看评价',
  },
  fr: {
    regionLabel: 'Avis clients Betterway Mortgages',
    plateTitle: 'Avis Clients',
    plateSub: 'BETTERWAY · GOOGLE',
    verifiedLabel: 'Google',
    nextLabel: 'Afficher l’avis suivant',
    showPrefix: 'Afficher l’avis de',
  },
  es: {
    regionLabel: 'Reseñas de clientes de Betterway Mortgages',
    plateTitle: 'Reseñas',
    plateSub: 'BETTERWAY · GOOGLE',
    verifiedLabel: 'Google',
    nextLabel: 'Ver siguiente reseña',
    showPrefix: 'Mostrar reseña de',
  },
};

type BreakpointMetrics = {
  tabH: number;
  wellTop: number;
  stackStep: number;
};

const METRICS_DESKTOP: BreakpointMetrics = { tabH: 29, wellTop: 303, stackStep: 13 };
const METRICS_MOBILE: BreakpointMetrics = { tabH: 26, wellTop: 286, stackStep: 11.5 };
const METRICS_COMPACT: BreakpointMetrics = { tabH: 25, wellTop: 289, stackStep: 11 };

function readMetrics(): BreakpointMetrics {
  if (typeof window === 'undefined') return METRICS_DESKTOP;
  if (window.matchMedia('(max-width: 419px)').matches) return METRICS_COMPACT;
  if (window.matchMedia('(max-width: 639px)').matches) return METRICS_MOBILE;
  return METRICS_DESKTOP;
}

function renderHighlightedQuote(quote: string, isDark?: boolean) {
  const parts = quote.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <mark
          key={idx}
          className={`btd-highlight ${isDark ? 'btd-highlight--dark' : 'btd-highlight--light'}`}
        >
          {part.slice(2, -2)}
        </mark>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FiveStars({ color }: { color: string }) {
  return (
    <span className="btd-stars" style={{ color }} aria-label="5 out of 5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[12px] w-[12px] fill-current sm:h-[13px] sm:w-[13px]" aria-hidden="true">
          <path d="M10 1.6l2.55 5.18 5.72.83-4.14 4.03.98 5.7L10 14.65l-5.11 2.69.98-5.7-4.14-4.03 5.72-.83z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/**
 * Betterway Mortgages Signature Private-Banking Vault Testimonial Drawer:
 * Recreated directly from the Betterway logo's Gloss Obsidian, Signature Emerald,
 * and Sovereign Gold material DNA — with 8 staggered dossier cards, Betterway emblem
 * brass nameplate, interactive pull bar, drag-to-cycle gestures, and full responsive fit.
 */
export default function HeroTestimonialDrawer() {
  const { locale } = useLocaleCurrency();
  const reduce = useReducedMotion();
  const ui = DRAWER_COPY[locale];

  const cards = locale === 'ar' ? [ARABIC_LEAD_CARD, ...BASE_CARDS.slice(1)] : BASE_CARDS;
  const total = cards.length;

  const [active, setActive] = useState(0);
  const [hoveredTab, setHoveredTab] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [metrics, setMetrics] = useState<BreakpointMetrics>(METRICS_DESKTOP);

  useEffect(() => {
    const sync = () => setMetrics(readMetrics());
    sync();
    const mqSmall = window.matchMedia('(max-width: 639px)');
    const mqCompact = window.matchMedia('(max-width: 419px)');
    mqSmall.addEventListener('change', sync);
    mqCompact.addEventListener('change', sync);
    return () => {
      mqSmall.removeEventListener('change', sync);
      mqCompact.removeEventListener('change', sync);
    };
  }, []);

  const stepNext = useCallback(() => {
    setActive((cur) => (cur + 1) % total);
  }, [total]);

  const stepPrev = useCallback(() => {
    setActive((cur) => (cur - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (reduce || paused || dragging) return;
    const id = window.setInterval(stepNext, 6200);
    return () => window.clearInterval(id);
  }, [reduce, paused, dragging, stepNext]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setPaused(true);
      stepNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setPaused(true);
      stepPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPaused(true);
      setActive(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPaused(true);
      setActive(total - 1);
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setDragging(false);
    if (info.offset.x < -52 || info.velocity.x < -320 || info.offset.y > 46 || info.velocity.y > 300) {
      stepNext();
    } else if (info.offset.x > 52 || info.velocity.x > 320) {
      stepPrev();
    }
  };

  const current = cards[active];

  return (
    <div
      className="btd-root"
      role="region"
      aria-label={ui.regionLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setHoveredTab(null);
      }}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="btd-stage">
        {/* Deep Obsidian-Emerald Vault Cavity & Betterway Emerald-Gold Crest Lip */}
        <div className="btd-well" aria-hidden="true">
          <div className="btd-well__lip" />
        </div>

        {/* Clipped Layer Holding All 8 Brand-Matched Archival Dossier Cards */}
        <div className="btd-cards-clip">
          {cards.map((card, idx) => {
            const isActive = idx === active;
            const col = idx % 3;
            const restY = metrics.wellTop + metrics.tabH + 4 + idx * metrics.stackStep;
            const peekOffset = !isActive && hoveredTab === idx ? -7 : 0;
            const targetY = isActive ? metrics.tabH : restY + peekOffset;

            const cornerClass =
              col === 0 ? 'btd-card--col-0' : col === 1 ? 'btd-card--col-1' : 'btd-card--col-2';
            const tabPosClass =
              col === 0 ? 'btd-tab--col-0' : col === 1 ? 'btd-tab--col-1' : 'btd-tab--col-2';

            return (
              <motion.div
                key={card.id}
                className={`btd-slot ${isActive ? 'is-active' : ''}`}
                style={{ zIndex: isActive ? 60 : idx + 1 }}
                initial={false}
                animate={{
                  y: targetY,
                  x: 0,
                  rotate: 0,
                  scale: isActive ? 1 : 0.996,
                }}
                transition={
                  reduce
                    ? { duration: 0.16 }
                    : { type: 'spring', stiffness: 310, damping: 30, mass: 0.88 }
                }
                drag={isActive && !reduce}
                dragConstraints={{ top: -20, bottom: 86, left: -120, right: 120 }}
                dragElastic={0.36}
                dragSnapToOrigin
                whileDrag={{ scale: 1.012, cursor: 'grabbing' }}
                onDragStart={() => {
                  setDragging(true);
                  setPaused(true);
                }}
                onDragEnd={handleDragEnd}
              >
                <article
                  className={`btd-card ${cornerClass} ${card.isDark ? 'btd-card--dark' : 'btd-card--light'} ${isActive ? 'is-active' : ''}`}
                  style={{ background: card.surface, color: card.ink }}
                >
                  {/* Signature Betterway Diagonal Gloss Sheen (echoing bw-gloss-sheen in icon.svg) */}
                  <span className="btd-card__sheen" aria-hidden="true" />

                  {/* Integral Chamfered Folder Tab with Emerald/Gold Status Jewel */}
                  <button
                    type="button"
                    className={`btd-tab ${tabPosClass}`}
                    style={{ backgroundColor: card.tabBg, color: card.ink }}
                    aria-label={`${ui.showPrefix} ${card.name}`}
                    aria-pressed={isActive}
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseEnter={() => {
                      if (!isActive) setHoveredTab(idx);
                    }}
                    onMouseLeave={() => {
                      if (hoveredTab === idx) setHoveredTab(null);
                    }}
                    onClick={() => {
                      setPaused(true);
                      if (isActive) {
                        stepNext();
                      } else {
                        setActive(idx);
                      }
                    }}
                  >
                    <span className="btd-tab__lead">
                      <span
                        className="btd-tab__dot"
                        style={{ backgroundColor: card.dotColor }}
                        aria-hidden="true"
                      />
                      <span dir="auto" className="btd-tab__name">
                        {card.name}
                      </span>
                    </span>
                    <span className="btd-tab__num num">{card.num}</span>
                  </button>

                  <div className="btd-card__body" aria-hidden={!isActive}>
                    {/* Top Metadata Strip + 5-Star Rating */}
                    <div className="btd-card__meta">
                      <span dir="auto" className="btd-card__index num">
                        No. {card.num} · {card.category}
                      </span>
                      <FiveStars color={card.starColor} />
                    </div>

                    {/* Verbatim Client Quote with Highlighted Key Phrase */}
                    <blockquote dir="auto" className="btd-card__quote">
                      “{renderHighlightedQuote(card.quote, card.isDark)}”
                    </blockquote>

                    {/* Hairline Rule & Client Identity Footer */}
                    <div className="btd-card__rule" aria-hidden="true" />

                    <footer className="btd-card__foot">
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <span
                          className={`btd-avatar ${card.isDark ? 'btd-avatar--dark' : 'btd-avatar--light'}`}
                          aria-hidden="true"
                        >
                          {card.initials}
                        </span>
                        <div className="min-w-0">
                          <p dir="auto" className="btd-author">
                            {card.name}
                          </p>
                          <p dir="auto" className="btd-role">
                            {card.role}
                          </p>
                        </div>
                      </div>

                      <a
                        href={GOOGLE_REVIEWS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        onPointerDown={(e) => e.stopPropagation()}
                        className={`btd-google-chip ${card.isDark ? 'btd-google-chip--dark' : 'btd-google-chip--light'}`}
                        aria-label="Read Betterway Mortgages reviews on Google"
                      >
                        <GoogleMark />
                        <span>{ui.verifiedLabel}</span>
                        <ArrowUpRight size={11} strokeWidth={2.3} className="opacity-75 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    </footer>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        {/* Machined Gloss-Obsidian Side Rails with Subtle Gold Edge Catch-Light */}
        <div className="btd-rail btd-rail--left" aria-hidden="true" />
        <div className="btd-rail btd-rail--right" aria-hidden="true" />

        {/* Betterway Fluted Gloss-Obsidian Vault Face + Sovereign Gold Emblem Plate & Pull Handle */}
        <div className="btd-front">
          <div className="btd-front__recess">
            {/* Brushed Sovereign Gold Bezel Housing the Official Betterway Emblem */}
            <div className="btd-plate">
              <span className="btd-rivet btd-rivet--left" aria-hidden="true" />
              <span className="btd-rivet btd-rivet--right" aria-hidden="true" />
              <div className="btd-plate__medallion">
                <img loading="lazy" decoding="async"
                  src="/brand/icon.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="btd-plate__icon"
                />
                <div className="btd-plate__copy">
                  <span className="btd-plate__title">{ui.plateTitle}</span>
                  <span className="btd-plate__sub">{ui.plateSub}</span>
                </div>
              </div>
            </div>

            {/* Interactive Brushed Sovereign Gold Pull Handle with Emerald Jewel Core */}
            <motion.button
              type="button"
              onClick={() => {
                setPaused(true);
                stepNext();
              }}
              whileTap={reduce ? undefined : { y: 2, scale: 0.985 }}
              className="btd-handle"
              aria-label={ui.nextLabel}
              title={ui.nextLabel}
            >
              <span className="btd-handle__boss btd-handle__boss--left" aria-hidden="true" />
              <span className="btd-handle__boss btd-handle__boss--right" aria-hidden="true" />
              <span className="btd-handle__bar" aria-hidden="true">
                <span className="btd-handle__emerald" />
              </span>
            </motion.button>
          </div>
        </div>

        {/* Accessible Screen-Reader Live Announcement */}
        <span className="sr-only" aria-live="polite">
          {current.name}: {current.quote.replace(/\*\*/g, '')}
        </span>
      </div>
    </div>
  );
}
