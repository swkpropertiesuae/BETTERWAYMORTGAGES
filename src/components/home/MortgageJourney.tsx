'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BadgeCheck,
  Building2,
  Check,
  FileCheck2,
  FileSignature,
  Gauge,
  Heart,
  Home,
  KeyRound,
  Landmark,
  MessagesSquare,
  ScanSearch,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { BANKS } from '@/data/banks';

/**
 * The home-buyer's mortgage journey in the UAE, told from the client's side, on a loop.
 *
 * Rail adapted from the 21st.dev "Vertical Descriptive Stepper" (sean0205): vertical nav,
 * icon indicator per step, a connecting separator that fills as steps complete, and a
 * description that opens on the active step. Restyled to the brand, numerals removed
 * (icons carry each stage), and paired with a stage panel that plays a small element
 * animation for whichever step is active.
 *
 * Auto-advances while visible; pauses on hover or focus; any step can be picked.
 * Reduced motion: no auto-advance and no element motion, steps stay clickable.
 */

type Step = { key: string; title: string; desc: string; icon: LucideIcon; Scene: ComponentType };

const EMERALD = '#0e6954';
const STEP_MS = 3600;

const STEPS: Step[] = [
  { key: 'home', title: 'Find your home', desc: 'Browse, view and shortlist the property you love.', icon: Home, Scene: SceneHome },
  { key: 'broker', title: 'Speak to a broker', desc: 'Share your goals, income and budget in one conversation.', icon: MessagesSquare, Scene: SceneBroker },
  { key: 'eligibility', title: 'Eligibility & DBR check', desc: 'Salary, credit report and debt burden reviewed upfront.', icon: Gauge, Scene: SceneEligibility },
  { key: 'compare', title: 'Compare & shortlist banks', desc: 'Rates, fees and terms side by side; the best fits shortlisted.', icon: Scale, Scene: SceneCompare },
  { key: 'preapproval', title: 'Pre-approval', desc: 'Submit your documents and receive the bank’s pre-approval.', icon: FileCheck2, Scene: ScenePreApproval },
  { key: 'mou', title: 'Offer & MOU', desc: 'Agree the price and sign the MOU with the seller.', icon: FileSignature, Scene: SceneMou },
  { key: 'valuation', title: 'Property valuation', desc: 'The bank’s valuer inspects the home and confirms its value.', icon: ScanSearch, Scene: SceneValuation },
  { key: 'offer', title: 'Final offer letter', desc: 'Review and sign the bank’s final offer.', icon: BadgeCheck, Scene: SceneOfferLetter },
  { key: 'disbursal', title: 'Transfer & disbursal', desc: 'The loan is released at transfer and the keys are yours.', icon: KeyRound, Scene: SceneDisbursal },
];

export default function MortgageJourney() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !reduce && !paused && visible;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, active]);

  const step = STEPS[active];
  const Scene = step.Scene;
  const progress = active / (STEPS.length - 1);

  return (
    <div
      ref={rootRef}
      className="bwj"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="bwj-head">
        <span className="bwj-eyebrow">
          <span className="bw-live-dot" aria-hidden="true" />
          Your mortgage journey
        </span>
        <span className="bwj-headline">From first viewing to keys in hand</span>
      </div>

      <div className="bwj-body">
        {/* Stage: element animation for the active step */}
        <div className="bwj-stage" aria-live="polite">
          <div className="bwj-stage__grid" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.div
              key={step.key}
              className="bwj-stage__scene"
              initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={reduce ? undefined : { opacity: 0, y: -10, filter: 'blur(6px)' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <Scene />
            </motion.div>
          </AnimatePresence>
          <p className="bwj-stage__caption">{step.title}</p>
        </div>

        {/* Rail: the stepper */}
        <nav className="bwj-rail" aria-label="Mortgage journey stages">
          <span className="bwj-rail__track" aria-hidden="true">
            <motion.span
              className="bwj-rail__fill"
              initial={false}
              animate={{ scaleY: progress }}
              transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
          <ol role="tablist" aria-orientation="vertical" className="bwj-list">
            {STEPS.map((s, i) => {
              const state = i < active ? 'done' : i === active ? 'active' : 'todo';
              const Icon = state === 'done' ? Check : s.icon;
              return (
                <li key={s.key} className="bwj-item" data-state={state}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    className="bwj-trigger"
                    onClick={() => setActive(i)}
                  >
                    <span className="bwj-dot">
                      {state === 'active' && running && (
                        <svg className="bwj-dot__timer" viewBox="0 0 36 36" aria-hidden="true">
                          <motion.circle
                            key={`t-${active}`}
                            cx="18"
                            cy="18"
                            r="16.5"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: STEP_MS / 1000, ease: 'linear' }}
                          />
                        </svg>
                      )}
                      <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="bwj-text">
                      <span className="bwj-title">{s.title}</span>
                      <AnimatePresence initial={false}>
                        {state === 'active' && (
                          <motion.span
                            className="bwj-desc"
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduce ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <span className="block pt-1">{s.desc}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------
   Stage scenes. Each plays once on mount (the stage remounts per step). Vector + DOM only.
   ------------------------------------------------------------------------------------------ */

const pop = { type: 'spring', stiffness: 420, damping: 20 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

function SceneHome() {
  return (
    <div className="bwj-card w-[78%]">
      <div className="relative h-[92px] overflow-hidden rounded-[12px] bg-gradient-to-br from-[#0e6954] via-[#0b8a6c] to-[#1df0b6]">
        <svg viewBox="0 0 200 92" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <motion.path
            d="M0 92 V64 H22 V40 H34 V64 H48 V28 H60 L66 10 L72 28 H84 V64 H100 V46 H118 V64 H132 V34 H146 V64 H164 V52 H182 V64 H200 V92 Z"
            fill="rgba(255,255,255,0.22)"
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease }}
          />
        </svg>
        <motion.span
          className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white shadow-md"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.25, 1] }}
          transition={{ delay: 1.1, duration: 0.45 }}
        >
          <Heart size={15} className="text-[#d92d20]" fill="#d92d20" />
        </motion.span>
      </div>
      <div className="mt-3 space-y-1.5">
        <span className="block h-2.5 w-2/3 rounded-full bg-[#e3e7ee]" />
        <span className="block h-2 w-1/2 rounded-full bg-[#eef1f5]" />
      </div>
      <motion.span
        className="bwj-pill mt-3"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.45, duration: 0.3 }}
      >
        <Check size={12} strokeWidth={3} /> Shortlisted
      </motion.span>
    </div>
  );
}

function SceneBroker() {
  return (
    <div className="flex w-[84%] flex-col gap-2.5">
      <motion.div
        className="bwj-bubble bwj-bubble--me self-end"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.35, ease }}
      >
        I found a home. Can I get a mortgage?
      </motion.div>
      <motion.div
        className="bwj-bubble self-start"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.35, ease }}
      >
        Absolutely. Let’s look at your income and goals together.
      </motion.div>
      <motion.div
        className="bwj-bubble flex items-center gap-1 self-start !py-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        aria-hidden="true"
      >
        {[0, 1, 2].map((d) => (
          <motion.i
            key={d}
            className="block h-1.5 w-1.5 rounded-full bg-[#0e6954]"
            animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function SceneEligibility() {
  const checks = ['Salary', 'Credit report', 'Existing loans'];
  return (
    <div className="flex w-[84%] flex-col items-center">
      <svg viewBox="0 0 200 112" className="w-[72%]" aria-hidden="true">
        <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#eef1f5" strokeWidth="14" strokeLinecap="round" />
        <path d="M20 100 A80 80 0 0 1 128 25" fill="none" stroke="#cdeee2" strokeWidth="14" strokeLinecap="round" />
        <path d="M150 42 A80 80 0 0 1 180 100" fill="none" stroke="#fbe1df" strokeWidth="14" strokeLinecap="round" />
        <motion.path
          d="M20 100 A80 80 0 0 1 100 20"
          fill="none"
          stroke={EMERALD}
          strokeWidth="14"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease }}
        />
        <motion.g
          style={{ transformBox: 'view-box', transformOrigin: '100px 100px' }}
          initial={{ rotate: -90 }}
          animate={{ rotate: -8 }}
          transition={{ duration: 1.1, ease }}
        >
          <line x1="100" y1="100" x2="100" y2="38" stroke="#070e1a" strokeWidth="4" strokeLinecap="round" />
        </motion.g>
        <circle cx="100" cy="100" r="8" fill="#070e1a" />
      </svg>
      <motion.p
        className="mt-1 text-[12.5px] font-semibold text-[#0e6954]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        DBR within the limit
      </motion.p>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
        {checks.map((c, i) => (
          <motion.span
            key={c}
            className="bwj-pill"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...pop, delay: 1.3 + i * 0.2 }}
          >
            <Check size={11} strokeWidth={3} /> {c}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

const COMPARE_BANKS = ['emirates-nbd', 'fab', 'adcb']
  .map((k) => BANKS.find((b) => b.key === k))
  .filter((b): b is (typeof BANKS)[number] => Boolean(b));

function SceneCompare() {
  const widths = [0.62, 0.9, 0.74];
  const best = 1;
  return (
    <div className="flex w-[86%] flex-col gap-2">
      {COMPARE_BANKS.map((b, i) => (
        <motion.div
          key={b.key}
          className={`bwj-row ${i === best ? 'is-best' : ''}`}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.12 * i, duration: 0.35, ease }}
        >
          <span className="bwh-logo shrink-0" title={b.name}>
            <img src={b.logo} alt="" />
          </span>
          <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-[#eef1f5]">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ background: i === best ? EMERALD : '#9fb3ac' }}
              initial={{ width: 0 }}
              animate={{ width: `${widths[i] * 100}%` }}
              transition={{ delay: 0.4 + 0.12 * i, duration: 0.8, ease }}
            />
          </span>
          {i === best && (
            <motion.span
              className="bwj-pill !bg-[#fbf3df] !text-[#8a6516]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...pop, delay: 1.4 }}
            >
              Best fit
            </motion.span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function ScenePreApproval() {
  const docs = ['Passport & visa', 'Emirates ID', 'Salary certificate', 'Bank statements'];
  return (
    <div className="relative w-[80%]">
      <div className="bwj-card flex flex-col gap-2">
        {docs.map((d, i) => (
          <div key={d} className="flex items-center gap-2.5 text-[12.5px] font-medium text-[#0b1320]">
            <motion.span
              className="grid h-5 w-5 place-items-center rounded-full"
              initial={{ backgroundColor: '#eef1f5', color: '#eef1f5' }}
              animate={{ backgroundColor: EMERALD, color: '#ffffff' }}
              transition={{ delay: 0.3 + i * 0.3, duration: 0.25 }}
            >
              <Check size={11} strokeWidth={3.2} />
            </motion.span>
            {d}
          </div>
        ))}
      </div>
      <motion.span
        className="bwj-stamp -bottom-4 -right-3"
        initial={{ opacity: 0, scale: 1.8, rotate: -24 }}
        animate={{ opacity: 1, scale: 1, rotate: -10 }}
        transition={{ delay: 1.7, duration: 0.35, ease }}
      >
        Pre-approved
      </motion.span>
    </div>
  );
}

function SceneMou() {
  return (
    <div className="bwj-card w-[74%]">
      <div className="flex items-center gap-2">
        <FileSignature size={16} className="text-[#0e6954]" />
        <span className="text-[12.5px] font-semibold text-[#0b1320]">Memorandum of Understanding</span>
      </div>
      <div className="mt-3 space-y-1.5">
        {['w-full', 'w-11/12', 'w-4/5', 'w-2/3'].map((w) => (
          <span key={w} className={`block h-1.5 rounded-full bg-[#eef1f5] ${w}`} />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {['Buyer', 'Seller'].map((who, i) => (
          <div key={who}>
            <svg viewBox="0 0 120 34" className="h-8 w-full" aria-hidden="true">
              <motion.path
                d={i === 0 ? 'M4 24 C 16 4, 24 30, 36 16 S 56 4, 62 22 S 86 30, 96 12 L 116 18' : 'M4 20 C 14 30, 26 6, 40 20 S 60 30, 72 10 S 98 24, 116 14'}
                fill="none"
                stroke="#070e1a"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.4 + i * 0.9, duration: 0.9, ease: 'easeInOut' }}
              />
            </svg>
            <span className="block border-t border-[#d6dce5] pt-1 text-[10.5px] font-semibold uppercase tracking-wide text-[#5b6675]">
              {who}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SceneValuation() {
  return (
    <div className="flex w-[80%] flex-col items-center">
      <div className="relative grid h-[118px] w-[150px] place-items-center overflow-hidden rounded-[14px] border border-[#d6dce5] bg-white">
        <Building2 size={58} strokeWidth={1.3} className="text-[#0e6954]" />
        <motion.span
          className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-[#1df0b6]/40 to-transparent"
          initial={{ top: '-30%' }}
          animate={{ top: ['-30%', '100%', '-30%'] }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
        {['left-2 top-2 border-l-2 border-t-2', 'right-2 top-2 border-r-2 border-t-2', 'left-2 bottom-2 border-l-2 border-b-2', 'right-2 bottom-2 border-r-2 border-b-2'].map((c) => (
          <span key={c} className={`absolute h-4 w-4 rounded-[3px] border-[#0e6954] ${c}`} />
        ))}
      </div>
      <motion.span
        className="bwj-pill mt-4"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.9, duration: 0.3 }}
      >
        <ShieldCheck size={12} strokeWidth={2.6} /> Value confirmed
      </motion.span>
    </div>
  );
}

function SceneOfferLetter() {
  return (
    <div className="relative w-[72%]">
      <motion.div
        className="bwj-card"
        initial={{ y: 26, rotate: 2 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.55, ease }}
      >
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#e6f5ef] text-[#0e6954]">
            <Landmark size={15} />
          </span>
          <span className="text-[12.5px] font-semibold text-[#0b1320]">Final offer letter</span>
        </div>
        <div className="mt-3 space-y-1.5">
          {['w-full', 'w-10/12', 'w-full', 'w-3/5'].map((w, i) => (
            <span key={i} className={`block h-1.5 rounded-full bg-[#eef1f5] ${w}`} />
          ))}
        </div>
        <div className="mt-4 h-6" />
      </motion.div>
      <motion.span
        className="bwj-stamp bottom-3 right-3"
        initial={{ opacity: 0, scale: 2, rotate: 10 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 1.0, duration: 0.3, ease }}
      >
        Approved
      </motion.span>
    </div>
  );
}

function SceneDisbursal() {
  const sparks = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div className="relative flex w-[84%] flex-col items-center">
      <motion.div
        className="bwj-card flex w-[78%] items-center gap-3 !py-3"
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-[#fbf3df] text-[#8a6516]">
          <Landmark size={15} />
        </span>
        <span className="flex-1">
          <span className="block text-[12px] font-semibold text-[#0b1320]">Loan released to seller</span>
          <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-[#eef1f5]" />
        </span>
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...pop, delay: 0.7 }}>
          <BadgeCheck size={18} className="text-[#0e6954]" />
        </motion.span>
      </motion.div>
      <div className="relative mt-5 grid h-[72px] w-[72px] place-items-center">
        {sparks.map((i) => {
          const a = (i / sparks.length) * Math.PI * 2;
          return (
            <motion.i
              key={i}
              className="absolute block h-1.5 w-1.5 rounded-full"
              style={{ background: i % 2 ? '#d7b158' : '#1df0b6' }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: Math.cos(a) * 46, y: Math.sin(a) * 46, opacity: [0, 1, 0] }}
              transition={{ delay: 1.3, duration: 0.9, ease: 'easeOut' }}
            />
          );
        })}
        <motion.span
          className="grid h-[72px] w-[72px] place-items-center rounded-full bg-gradient-to-br from-[#d7b158] to-[#b08a2e] text-white shadow-[0_12px_30px_-10px_rgba(176,138,46,0.7)]"
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ ...pop, delay: 1.0 }}
        >
          <KeyRound size={30} strokeWidth={2} />
        </motion.span>
      </div>
      <motion.p
        className="mt-3 text-[13px] font-semibold text-[#070e1a]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Keys in hand
      </motion.p>
    </div>
  );
}
