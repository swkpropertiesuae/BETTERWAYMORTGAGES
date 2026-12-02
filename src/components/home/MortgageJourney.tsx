'use client';

import { useEffect, useRef, useState, type ComponentType, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Check,
  FileCheck2,
  FileSignature,
  Gauge,
  Heart,
  Home,
  KeyRound,
  Landmark,
  MessagesSquare,
  Pause,
  Play,
  ScanSearch,
  Scale,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { BANKS } from '@/data/banks';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';

/**
 * Home hero: the client's mortgage journey in the UAE, from finding a home to disbursal.
 *
 * A dark emerald "app" card (stage title, animated scene, segmented progress) with white
 * notification satellites floating off its edges, a travelling border light and a gentle
 * pointer tilt. Stage logic follows the 21st.dev Vertical Descriptive Stepper (sean0205):
 * one active step, completed steps behind it, any step selectable; laid out here as a
 * segmented progress bar. Numerals are deliberately absent: icons and names carry stages.
 *
 * Auto-plays while on screen; pauses on hover, focus or the pause control. Reduced motion:
 * no auto-play, no tilt, scenes render in their final state.
 */

type Toast = { icon: LucideIcon; title: string; sub: string };
type Step = { key: string; title: string; desc: string; icon: LucideIcon; toast: Toast; Scene: ComponentType };

const STEP_MS = 4200;
const EASE = [0.22, 1, 0.36, 1] as const;
const POP = { type: 'spring', stiffness: 420, damping: 22 } as const;

const STEPS: Step[] = [
  {
    key: 'home', title: 'Find your home', desc: 'View, compare and shortlist the property you love.', icon: Home,
    toast: { icon: CalendarCheck, title: 'Viewing booked', sub: 'Saturday morning' }, Scene: SceneHome,
  },
  {
    key: 'broker', title: 'Speak to a broker', desc: 'One conversation about your goals, income and budget.', icon: MessagesSquare,
    toast: { icon: Sparkles, title: 'Advisor assigned', sub: 'Replies in minutes' }, Scene: SceneBroker,
  },
  {
    key: 'eligibility', title: 'Eligibility & DBR', desc: 'Salary, credit report and debt burden checked upfront.', icon: Gauge,
    toast: { icon: ShieldCheck, title: 'Credit report clear', sub: 'DBR looks healthy' }, Scene: SceneEligibility,
  },
  {
    key: 'compare', title: 'Compare banks', desc: 'Rates, fees and terms side by side. The best fits shortlisted.', icon: Scale,
    toast: { icon: Scale, title: 'Best fit found', sub: 'Across the whole market' }, Scene: SceneCompare,
  },
  {
    key: 'preapproval', title: 'Pre-approval', desc: 'Documents in, pre-approval out. Shop with confidence.', icon: FileCheck2,
    toast: { icon: BadgeCheck, title: 'Pre-approval received', sub: 'Ready to make an offer' }, Scene: ScenePreApproval,
  },
  {
    key: 'mou', title: 'Offer & MOU', desc: 'Agree the price and sign the MOU with the seller.', icon: FileSignature,
    toast: { icon: FileSignature, title: 'MOU signed', sub: 'Buyer and seller' }, Scene: SceneMou,
  },
  {
    key: 'valuation', title: 'Valuation', desc: 'The bank’s valuer inspects the home and confirms its value.', icon: ScanSearch,
    toast: { icon: ScanSearch, title: 'Valuation confirmed', sub: 'Matches the agreed price' }, Scene: SceneValuation,
  },
  {
    key: 'offer', title: 'Final offer letter', desc: 'Review the bank’s final offer, then sign.', icon: BadgeCheck,
    toast: { icon: Landmark, title: 'Final offer issued', sub: 'Ready for your signature' }, Scene: SceneOfferLetter,
  },
  {
    key: 'disbursal', title: 'Transfer & disbursal', desc: 'The loan is released at transfer. The keys are yours.', icon: KeyRound,
    toast: { icon: KeyRound, title: 'Funds released', sub: 'Welcome home' }, Scene: SceneDisbursal,
  },
];

/** Arabic text for the visible step copy and frame labels (scene micro-labels stay as drawn). */
const AR_STEPS: Record<string, { title: string; desc: string; toast: [string, string] }> = {
  home: { title: 'اعثر على منزلك', desc: 'شاهد العقارات وقارن بينها واختر المنزل الذي تحبه.', toast: ['تم حجز المعاينة', 'صباح السبت'] },
  broker: { title: 'تحدث إلى وسيط', desc: 'محادثة واحدة حول أهدافك ودخلك وميزانيتك.', toast: ['تم تعيين مستشارك', 'يرد خلال دقائق'] },
  eligibility: { title: 'الأهلية ونسبة عبء الدين', desc: 'نتحقق من الراتب والتقرير الائتماني وعبء الدين مسبقاً.', toast: ['التقرير الائتماني سليم', 'نسبة عبء الدين جيدة'] },
  compare: { title: 'قارن بين البنوك', desc: 'الأسعار والرسوم والشروط جنباً إلى جنب، مع أفضل الخيارات.', toast: ['وجدنا الأنسب لك', 'من بين بنوك السوق كلها'] },
  preapproval: { title: 'الموافقة المبدئية', desc: 'تقدّم مستنداتك وتحصل على موافقة مبدئية لتشتري بثقة.', toast: ['وصلت الموافقة المبدئية', 'جاهز لتقديم عرض'] },
  mou: { title: 'العرض ومذكرة التفاهم', desc: 'اتفق على السعر ووقّع مذكرة التفاهم مع البائع.', toast: ['تم توقيع مذكرة التفاهم', 'المشتري والبائع'] },
  valuation: { title: 'التقييم', desc: 'يعاين مقيّم البنك العقار ويؤكد قيمته.', toast: ['تم تأكيد التقييم', 'مطابق للسعر المتفق عليه'] },
  offer: { title: 'خطاب العرض النهائي', desc: 'راجع العرض النهائي من البنك ثم وقّعه.', toast: ['صدر العرض النهائي', 'جاهز لتوقيعك'] },
  disbursal: { title: 'نقل الملكية والصرف', desc: 'يُصرف التمويل عند نقل الملكية، والمفاتيح لك.', toast: ['تم صرف التمويل', 'مرحباً بك في منزلك'] },
};
const CHROME = {
  en: { app: 'Your home loan', live: 'In progress', now: 'Now', next: 'Next', advisor: 'Your Betterway advisor', online: 'Online · with you to the keys', toastNow: 'now' },
  ar: { app: 'تمويلك العقاري', live: 'قيد التنفيذ', now: 'الآن', next: 'التالي', advisor: 'مستشارك في بيترواي', online: 'متصل · معك حتى المفاتيح', toastNow: 'الآن' },
} as const;

export default function MortgageJourney() {
  const reduce = useReducedMotion();
  const { locale } = useLocaleCurrency();
  const isAr = locale === 'ar';
  const L = isAr ? CHROME.ar : CHROME.en;
  const tr = (st: Step) => (isAr ? { title: AR_STEPS[st.key].title, desc: AR_STEPS[st.key].desc, toast: { title: AR_STEPS[st.key].toast[0], sub: AR_STEPS[st.key].toast[1] } } : { title: st.title, desc: st.desc, toast: st.toast });
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !reduce && !hovered && !userPaused && visible;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, active]);

  // Pointer tilt (desktop pointers only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), { stiffness: 140, damping: 18 });
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === 'touch') return;
    const b = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - b.left) / b.width - 0.5);
    py.set((e.clientY - b.top) / b.height - 0.5);
  };
  const onLeave = () => { setHovered(false); px.set(0); py.set(0); };

  const step = STEPS[active];
  const next = STEPS[(active + 1) % STEPS.length];
  const stepT = tr(step);
  const nextT = tr(next);
  const Scene = step.Scene;
  const ToastIcon = step.toast.icon;
  const StepIcon = step.icon;

  return (
    <div
      ref={rootRef}
      className="bwx"
      onPointerMove={onMove}
      onPointerEnter={(e) => { if (e.pointerType !== 'touch') setHovered(true); }}
      onPointerLeave={onLeave}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <motion.div className="bwx-card" style={reduce ? undefined : { rotateX: rx, rotateY: ry }}>
        <span className="bwx-card__beam" aria-hidden="true" />
        <span className="bwx-card__grid" aria-hidden="true" />

        {/* App bar */}
        <div className="bwx-bar">
          <span className="bwx-brand">
            <span className="bwx-brand__mark" aria-hidden="true"><Home size={13} strokeWidth={2.4} /></span>
            {L.app}
          </span>
          <span className="bwx-live">
            <span className="bwx-live__dot" aria-hidden="true" />
            {L.live}
          </span>
        </div>

        {/* Stage title */}
        <div className="bwx-title" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.key}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <span className="bwx-title__eyebrow">
                <StepIcon size={13} strokeWidth={2.4} aria-hidden="true" /> {L.now}
              </span>
              <p className="bwx-title__h font-display">{stepT.title}</p>
              <p className="bwx-title__p">{stepT.desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scene */}
        <div className="bwx-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.key}
              className="bwx-stage__scene"
              initial={reduce ? false : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={reduce ? undefined : { opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Scene />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress */}
        <div className="bwx-progress">
          <div className="bwx-segs" role="tablist" aria-label="Mortgage journey stages">
            {STEPS.map((s, i) => {
              const state = i < active ? 'done' : i === active ? 'active' : 'todo';
              return (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={tr(s).title}
                  title={s.title}
                  className="bwx-seg"
                  data-state={state}
                  onClick={() => setActive(i)}
                >
                  <span className="bwx-seg__track">
                    {state === 'active' && (
                      <motion.span
                        key={`f-${active}-${running}`}
                        className="bwx-seg__fill"
                        initial={{ scaleX: running ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: running ? STEP_MS / 1000 : 0, ease: 'linear' }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="bwx-progress__meta">
            <span className="bwx-next">
              {L.next} <b>{nextT.title}</b>
            </span>
            {!reduce && (
              <button
                type="button"
                className="bwx-play"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? 'Play the journey' : 'Pause the journey'}
              >
                {userPaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Satellite: per-stage notification */}
      <div className="bwx-toast-slot" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.key}
            className="bwx-toast"
            initial={reduce ? false : { opacity: 0, y: -10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -6, scale: 0.96 }}
            transition={{ ...POP, delay: reduce ? 0 : 0.5 }}
          >
            <span className="bwx-toast__ic"><ToastIcon size={16} strokeWidth={2.2} /></span>
            <span className="min-w-0">
              <span className="bwx-toast__t">{stepT.toast.title}</span>
              <span className="bwx-toast__s">{stepT.toast.sub}</span>
            </span>
            <span className="bwx-toast__now">{L.toastNow}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Satellite: advisor presence */}
      <div className="bwx-advisor" aria-hidden="true">
        <span className="bwx-advisor__av">
          <MessagesSquare size={15} strokeWidth={2.2} />
          <i />
        </span>
        <span>
          <span className="bwx-advisor__t">{L.advisor}</span>
          <span className="bwx-advisor__s">{L.online}</span>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------
   Scenes: dark glass, mint and gold. Each plays once per mount.
   ------------------------------------------------------------------------------------------ */

function Line({ w, className = '' }: { w: string; className?: string }) {
  return <span className={`bwx-line ${className}`} style={{ width: w }} />;
}

function SceneHome() {
  return (
    <div className="bwx-glass w-[min(80%,300px)] p-2.5">
      <div className="bwx-photo">
        <svg viewBox="0 0 240 120" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="180" cy="40" r="18" fill="#e3cb9c" opacity="0.9" />
          <motion.path
            d="M0 120 V86 H18 V58 H30 V86 H46 V40 H58 L66 14 L74 40 H86 V86 H104 V64 H122 V86 H138 V48 H154 V86 H172 V70 H190 V86 H208 V56 H222 V86 H240 V120 Z"
            fill="rgba(6, 14, 23, 0.55)"
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          />
        </svg>
        <motion.span
          className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white shadow-lg"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          transition={{ delay: 1.1, duration: 0.45 }}
        >
          <Heart size={15} className="text-[#e5484d]" fill="#e5484d" />
        </motion.span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3 px-1 pb-1">
        <span className="flex flex-1 flex-col gap-1.5">
          <Line w="72%" className="!bg-white/25" />
          <Line w="48%" />
        </span>
        <motion.span className="bwx-chip" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>
          <Check size={11} strokeWidth={3} /> Shortlisted
        </motion.span>
      </div>
    </div>
  );
}

function SceneBroker() {
  return (
    <div className="flex w-[min(86%,330px)] flex-col gap-2.5">
      <motion.div className="bwx-bubble bwx-bubble--me self-end" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, duration: 0.35, ease: EASE }}>
        I found a home. Can I get a mortgage?
      </motion.div>
      <motion.div className="bwx-bubble self-start" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, duration: 0.35, ease: EASE }}>
        Absolutely. Let’s map your income and goals, then find the right banks.
      </motion.div>
      <motion.div className="bwx-bubble flex items-center gap-1 self-start !py-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        {[0, 1, 2].map((d) => (
          <motion.i
            key={d}
            className="block h-1.5 w-1.5 rounded-full bg-[#e2c89a]"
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
    <div className="flex flex-col items-center">
      <div className="relative grid h-[132px] w-[132px] place-items-center">
        <svg viewBox="0 0 132 132" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="66" cy="66" r="54" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="10" />
          <motion.circle
            cx="66" cy="66" r="54" fill="none" stroke="url(#bwx-ring)" strokeWidth="10" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 0.64 }} transition={{ duration: 1.2, ease: EASE }}
            style={{ filter: 'drop-shadow(0 0 8px rgba(211, 178, 122,0.55))' }}
          />
          <defs>
            <linearGradient id="bwx-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e2c89a" />
              <stop offset="1" stopColor="#2f557d" />
            </linearGradient>
          </defs>
        </svg>
        <span className="text-center">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">DBR</span>
          <motion.span className="font-display block text-[22px] font-semibold text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            Healthy
          </motion.span>
        </span>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {checks.map((c, i) => (
          <motion.span key={c} className="bwx-chip" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...POP, delay: 1.2 + i * 0.18 }}>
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
  const widths = [0.58, 0.9, 0.72];
  const best = 1;
  return (
    <div className="flex w-[min(88%,340px)] flex-col gap-2">
      {COMPARE_BANKS.map((b, i) => (
        <motion.div
          key={b.key}
          className={`bwx-row ${i === best ? 'is-best' : ''}`}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.12 * i, duration: 0.35, ease: EASE }}
        >
          <span className="bwh-logo shrink-0" title={b.name}><img src={b.logo} alt="" /></span>
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ background: i === best ? 'linear-gradient(90deg,#2f557d,#e2c89a)' : 'rgba(255,255,255,0.28)' }}
              initial={{ width: 0 }}
              animate={{ width: `${widths[i] * 100}%` }}
              transition={{ delay: 0.4 + 0.12 * i, duration: 0.9, ease: EASE }}
            />
          </span>
          {i === best && (
            <motion.span className="bwx-chip bwx-chip--gold" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...POP, delay: 1.4 }}>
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
    <div className="relative w-[min(78%,290px)]">
      <div className="bwx-glass flex flex-col gap-2.5 p-4">
        {docs.map((d, i) => (
          <div key={d} className="flex items-center gap-2.5 text-[13px] font-medium text-white/90">
            <motion.span
              className="grid h-5 w-5 place-items-center rounded-full"
              initial={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0)' }}
              animate={{ backgroundColor: '#e2c89a', color: '#08131f' }}
              transition={{ delay: 0.3 + i * 0.3, duration: 0.25 }}
            >
              <Check size={11} strokeWidth={3.2} />
            </motion.span>
            {d}
          </div>
        ))}
      </div>
      <motion.span
        className="bwx-seal -bottom-5 -right-4"
        initial={{ opacity: 0, scale: 1.8, rotate: -30 }}
        animate={{ opacity: 1, scale: 1, rotate: -10 }}
        transition={{ delay: 1.7, duration: 0.35, ease: EASE }}
      >
        <BadgeCheck size={14} /> Pre-approved
      </motion.span>
    </div>
  );
}

function SceneMou() {
  return (
    <div className="bwx-glass w-[min(78%,300px)] p-4">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-white">
        <FileSignature size={15} className="text-[#e2c89a]" /> Memorandum of Understanding
      </div>
      <div className="mt-3 flex flex-col gap-1.5">
        <Line w="100%" /><Line w="92%" /><Line w="80%" /><Line w="64%" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {['Buyer', 'Seller'].map((who, i) => (
          <div key={who}>
            <svg viewBox="0 0 120 34" className="h-8 w-full" aria-hidden="true">
              <motion.path
                d={i === 0 ? 'M4 24 C 16 4, 24 30, 36 16 S 56 4, 62 22 S 86 30, 96 12 L 116 18' : 'M4 20 C 14 30, 26 6, 40 20 S 60 30, 72 10 S 98 24, 116 14'}
                fill="none" stroke="#e2c89a" strokeWidth="2" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.4 + i * 0.9, duration: 0.9, ease: 'easeInOut' }}
              />
            </svg>
            <span className="block border-t border-white/15 pt-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/50">{who}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SceneValuation() {
  return (
    <div className="flex flex-col items-center">
      <div className="bwx-glass relative grid h-[128px] w-[164px] place-items-center overflow-hidden">
        <Building2 size={60} strokeWidth={1.2} className="text-white/85" />
        <motion.span
          className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[#e2c89a]/35 to-transparent"
          initial={{ top: '-30%' }} animate={{ top: ['-30%', '100%', '-30%'] }} transition={{ duration: 2, ease: 'easeInOut' }}
        />
        {['left-2 top-2 border-l-2 border-t-2', 'right-2 top-2 border-r-2 border-t-2', 'left-2 bottom-2 border-l-2 border-b-2', 'right-2 bottom-2 border-r-2 border-b-2'].map((c) => (
          <span key={c} className={`absolute h-4 w-4 rounded-[3px] border-[#e2c89a] ${c}`} />
        ))}
      </div>
      <motion.span className="bwx-chip mt-4" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }}>
        <ShieldCheck size={12} strokeWidth={2.6} /> Value confirmed
      </motion.span>
    </div>
  );
}

function SceneOfferLetter() {
  return (
    <div className="relative w-[min(74%,280px)]">
      <motion.div className="bwx-glass p-4" initial={{ y: 26, rotate: 2 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.55, ease: EASE }}>
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-[#e2c89a]/15 text-[#e2c89a]"><Landmark size={15} /></span>
          <span className="text-[13px] font-semibold text-white">Final offer letter</span>
        </div>
        <div className="mt-3 flex flex-col gap-1.5">
          <Line w="100%" /><Line w="84%" /><Line w="100%" /><Line w="58%" />
        </div>
        <div className="h-8" />
      </motion.div>
      <motion.span
        className="bwx-seal bottom-3 right-3"
        initial={{ opacity: 0, scale: 2, rotate: 12 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 1.0, duration: 0.3, ease: EASE }}
      >
        <Check size={13} strokeWidth={3} /> Approved
      </motion.span>
    </div>
  );
}

function SceneDisbursal() {
  const sparks = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="flex w-[min(86%,320px)] flex-col items-center">
      <motion.div className="bwx-glass flex w-full items-center gap-3 px-3.5 py-3" initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5, ease: EASE }}>
        <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[#b8914f]/15 text-[#e3cb9c]"><Landmark size={15} /></span>
        <span className="flex-1">
          <span className="block text-[12.5px] font-semibold text-white">Loan released to seller</span>
          <Line w="60%" className="mt-1.5" />
        </span>
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...POP, delay: 0.7 }}>
          <BadgeCheck size={18} className="text-[#e2c89a]" />
        </motion.span>
      </motion.div>
      <div className="relative mt-5 grid h-[76px] w-[76px] place-items-center">
        {sparks.map((i) => {
          const a = (i / sparks.length) * Math.PI * 2;
          return (
            <motion.i
              key={i}
              className="absolute block h-1.5 w-1.5 rounded-full"
              style={{ background: i % 2 ? '#e3cb9c' : '#e2c89a' }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: Math.cos(a) * 54, y: Math.sin(a) * 54, opacity: [0, 1, 0] }}
              transition={{ delay: 1.3, duration: 1, ease: 'easeOut' }}
            />
          );
        })}
        <motion.span
          className="grid h-[76px] w-[76px] place-items-center rounded-full bg-gradient-to-br from-[#e3cb9c] to-[#a97c35] text-[#2b2108] shadow-[0_0_40px_rgba(243,213,138,0.45)]"
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ ...POP, delay: 1.0 }}
        >
          <KeyRound size={32} strokeWidth={2} />
        </motion.span>
      </div>
      <motion.p className="font-display mt-3 text-[15px] font-semibold text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
        Keys in hand
      </motion.p>
    </div>
  );
}
