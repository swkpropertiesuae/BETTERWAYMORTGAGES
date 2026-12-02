'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';

/**
 * Home hero: a phone lock screen receiving Betterway notifications for each stage of a UAE
 * mortgage, from pre-approval to the title deed. Design follows the 21st.dev "Phone Feed
 * Notification" scene (21st/mg-dev-phone-feed), rebuilt natively in React and CSS so the
 * home page does not ship a video runtime.
 *
 * New notifications drop in at the top of the stack and push older ones down; a lock-screen
 * progress widget tracks the stage. Pauses off-screen, in hidden tabs, on hover/focus and via
 * the pause control (WCAG 2.2.2). Reduced motion: a still stack, no auto-play.
 */

type Note = { title: string; body: string };

const STAGES: Record<'en' | 'ar', Note[]> = {
  en: [
    { title: 'Pre-approval issued', body: 'Three banks approved you in principle. Valid for 60 days.' },
    { title: 'DBR check passed', body: 'Your debt burden is well inside the CBUAE 50% limit.' },
    { title: 'Best offer shortlisted', body: 'Fixed for 3 years. Every fee itemised, compared across 24 banks.' },
    { title: 'MOU signed', body: 'Form F signed with the seller. Your deposit cheque is held.' },
    { title: 'Valuation confirmed', body: 'The bank’s valuer matched the agreed price.' },
    { title: 'Final offer letter ready', body: 'Review the terms and sign. We’ve checked the fine print.' },
    { title: 'NOC received', body: 'Transfer booked at the trustee office for Thursday, 10:00.' },
    { title: 'Title deed issued', body: 'DLD transfer complete. The keys are yours. Welcome home.' },
  ],
  ar: [
    { title: 'صدرت الموافقة المبدئية', body: 'وافقت ثلاثة بنوك مبدئياً على طلبك، وهي سارية 60 يوماً.' },
    { title: 'اجتزت فحص عبء الدين', body: 'عبء دينك ضمن حد 50% الذي يحدده المصرف المركزي.' },
    { title: 'اخترنا أفضل عرض', body: 'فائدة ثابتة 3 سنوات مع تفصيل كل الرسوم، بعد مقارنة 24 بنكاً.' },
    { title: 'تم توقيع مذكرة التفاهم', body: 'وقّعت النموذج F مع البائع، وشيك الدفعة الأولى محفوظ.' },
    { title: 'تم تأكيد التقييم', body: 'قيّم مقيّم البنك العقار بالسعر المتفق عليه.' },
    { title: 'خطاب العرض النهائي جاهز', body: 'راجع الشروط ووقّع، فقد دققنا التفاصيل.' },
    { title: 'وصلت شهادة عدم الممانعة', body: 'حُجز موعد نقل الملكية لدى أمين التسجيل يوم الخميس 10:00.' },
    { title: 'صدر سند الملكية', body: 'اكتمل النقل في دائرة الأراضي. المفاتيح لك، مرحباً بك في منزلك.' },
  ],
};

const CHROME = {
  en: {
    app: 'Betterway',
    times: ['now', '2m ago', '1h ago', 'Yesterday'],
    widget: 'Your home loan',
    stepOf: (n: number, t: number) => `Step ${n} of ${t}`,
    date: 'Thursday, 3 December',
    pause: 'Pause notifications',
    play: 'Play notifications',
    label: 'A phone receiving Betterway updates for each stage of a UAE mortgage, from pre-approval to the title deed.',
  },
  ar: {
    app: 'بيترواي',
    times: ['الآن', 'قبل دقيقتين', 'قبل ساعة', 'أمس'],
    widget: 'تمويلك العقاري',
    stepOf: (n: number, t: number) => `المرحلة ${n} من ${t}`,
    date: 'الخميس، 3 ديسمبر',
    pause: 'إيقاف الإشعارات مؤقتاً',
    play: 'تشغيل الإشعارات',
    label: 'هاتف يتلقى تحديثات بيترواي لكل مرحلة من مراحل التمويل العقاري في الإمارات، من الموافقة المبدئية حتى سند الملكية.',
  },
} as const;

const STEP_MS = 2600;
const HOLD_MS = 3200;
const VISIBLE = 4;
/** Static-render and reduced-motion state: the first three stages delivered. */
const START = 3;
const SPRING = { type: 'spring', stiffness: 380, damping: 32, mass: 0.9 } as const;

export default function HeroPhoneFeed() {
  const reduce = useReducedMotion();
  const { locale } = useLocaleCurrency();
  const lang = locale === 'ar' ? 'ar' : 'en';
  const notes = STAGES[lang];
  const L = CHROME[lang];

  const [count, setCount] = useState(START);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const running = !reduce && !hovered && !userPaused && visible && tabVisible;
  useEffect(() => {
    if (!running) return;
    const done = count >= notes.length;
    const id = window.setTimeout(() => setCount(done ? 1 : count + 1), done ? HOLD_MS : STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, count, notes.length]);

  // Newest first, as on a lock screen.
  const shown = notes
    .slice(0, count)
    .map((n, i) => ({ ...n, i }))
    .reverse()
    .slice(0, VISIBLE);
  const pct = Math.round((count / notes.length) * 100);

  return (
    <div
      ref={rootRef}
      className="pm-phone-stage"
      onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <figure className="pm-phone" aria-label={L.label} role="img">
        <span className="pm-phone__btn pm-phone__btn--action" aria-hidden="true" />
        <span className="pm-phone__btn pm-phone__btn--vol-up" aria-hidden="true" />
        <span className="pm-phone__btn pm-phone__btn--vol-down" aria-hidden="true" />
        <span className="pm-phone__btn pm-phone__btn--power" aria-hidden="true" />

        <div className="pm-phone__screen" aria-hidden="true">
          <Wallpaper />

          <div className="pm-phone__status">
            <span className="num">9:41</span>
            <span className="pm-phone__island" />
            <StatusIcons />
          </div>

          <div className="pm-phone__clock">
            <p className="pm-phone__date">{L.date}</p>
            <p className="pm-phone__time num">9:41</p>
          </div>

          <div className="pm-phone__widget">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <img src="/brand/icon.svg" alt="" width={14} height={14} className="h-3.5 w-3.5" />
                {L.widget}
              </span>
              <span className="num opacity-80">{L.stepOf(Math.max(count, 1), notes.length)}</span>
            </div>
            <div className="pm-phone__bar">
              <motion.span
                className="pm-phone__bar-fill"
                initial={false}
                animate={{ width: `${pct}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <ol className="pm-phone__feed">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((n, pos) => (
                <motion.li
                  key={`${n.i}-${n.title}`}
                  layout={!reduce}
                  className="pm-note"
                  initial={reduce ? false : { opacity: 0, y: -28, scale: 0.92 }}
                  animate={{
                    opacity: pos === VISIBLE - 1 ? 0.55 : 1,
                    y: 0,
                    scale: pos === VISIBLE - 1 ? 0.95 : 1,
                  }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                  transition={reduce ? { duration: 0 } : SPRING}
                >
                  <span className="pm-note__icon">
                    <img src="/brand/icon.svg" alt="" width={22} height={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="pm-note__meta">
                      <span>{L.app}</span>
                      <span>{L.times[pos] ?? L.times[L.times.length - 1]}</span>
                    </span>
                    <span className="pm-note__title">{n.title}</span>
                    <span className="pm-note__body">{n.body}</span>
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>

          <div className="pm-phone__dock">
            <span className="pm-phone__round">
              <FlashIcon />
            </span>
            <span className="pm-phone__round">
              <CameraIcon />
            </span>
          </div>
          <span className="pm-phone__home" />
        </div>
      </figure>

      {!reduce && (
        <button
          type="button"
          className="pm-phone__control"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? L.play : L.pause}
          aria-pressed={userPaused}
        >
          {userPaused ? <Play size={13} fill="currentColor" aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}

/** Lock-screen wallpaper: navy dusk over a Dubai skyline silhouette, drawn in SVG. */
function Wallpaper() {
  return (
    <div className="pm-phone__wall">
      <svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMax slice" className="pm-phone__skyline">
        <path
          d="M0 160V122h14v-10h10v14h8V98h12v28h10v-40h6v-8h6v8h6v52h8v-30h12v30h8V70h4V44l3-18 3 18v26h4v56h8v-42h10v10h8v-30h14v52h10v-24h12v24h8v-60h4l4-10 4 10h4v60h8v-34h12v34h10v-16h10v16h8v-26h12v26h10v-12h12v48z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

function StatusIcons() {
  return (
    <span className="flex items-center gap-1.5">
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
        <rect x="0" y="7" width="3" height="4" rx="1" />
        <rect x="4.5" y="5" width="3" height="6" rx="1" />
        <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
        <rect x="13.5" y="0" width="3" height="11" rx="1" />
      </svg>
      <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
        <path d="M7.5 2.2c2.1 0 4 .8 5.5 2.2l1.1-1.1A9.2 9.2 0 0 0 7.5.6 9.2 9.2 0 0 0 .9 3.3L2 4.4a7.7 7.7 0 0 1 5.5-2.2Zm0 3.2c1.2 0 2.3.5 3.2 1.3l1.1-1.1a6.1 6.1 0 0 0-8.6 0l1.1 1.1c.9-.8 2-1.3 3.2-1.3Zm0 3.1c.4 0 .8.2 1 .4L7.5 10 6.5 8.9c.2-.2.6-.4 1-.4Z" />
      </svg>
      <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
        <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" opacity="0.4" />
        <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
        <path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" opacity="0.4" />
      </svg>
    </span>
  );
}

function FlashIcon() {
  return (
    <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor">
      <path d="M3 0h8v3.5L9.5 6v10.5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5V6L3 3.5V0Zm4 8a1 1 0 0 0-1 1v2a1 1 0 1 0 2 0V9a1 1 0 0 0-1-1Z" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg width="20" height="16" viewBox="0 0 20 16" fill="currentColor">
      <path d="M7 0h6l1.6 2.5H18a2 2 0 0 1 2 2V14a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2h3.4L7 0Zm3 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 1.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z" />
    </svg>
  );
}
