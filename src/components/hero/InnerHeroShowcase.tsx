'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  KeyRound,
  Landmark,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { useBenchmark } from '@/components/StartupExperience';
import HeroTestimonialDrawer from '@/components/home/HeroTestimonialDrawer';
import CalcPreviewCard, { hasCalcPreview } from '@/components/hero/CalcPreviewCard';
import { LICENCE } from '@/data/site';

export type InnerShowcaseVariant =
  | 'ltv'
  | 'rates'
  | 'calculators'
  | 'handover'
  | 'reviews'
  | 'partners'
  | 'portal'
  | 'advisory';

function inferVariant(pathname: string): InnerShowcaseVariant {
  if (pathname.startsWith('/reviews')) return 'reviews';
  if (pathname.startsWith('/rates') || pathname.startsWith('/ar/rates') || pathname.startsWith('/hot-offers')) return 'rates';
  if (
    pathname.startsWith('/calculators') ||
    pathname.startsWith('/tools') ||
    pathname.startsWith('/affordability') ||
    pathname.startsWith('/ar/calculators')
  ) {
    return 'calculators';
  }
  if (
    pathname.startsWith('/handover') ||
    pathname.startsWith('/areas') ||
    pathname.startsWith('/communities') ||
    pathname.startsWith('/ar/areas')
  ) {
    return 'handover';
  }
  if (
    pathname.startsWith('/mortgages') ||
    pathname.startsWith('/why-betterway') ||
    pathname.startsWith('/ar/mortgages')
  ) {
    return 'ltv';
  }
  if (pathname.startsWith('/partners') || pathname.startsWith('/hub')) return 'partners';
  if (pathname.startsWith('/portal')) return 'portal';
  return 'advisory';
}

/* --------------------------------------------------------------------------
   1. LTV & Statutory Deposit Compass (/mortgages/*, /why-betterway-vs-direct-bank)
   -------------------------------------------------------------------------- */
const LTV_PROFILES = [
  {
    key: 'expat-first',
    label: 'Expat ≤5M',
    labelAr: 'مقيم ≤ 5م',
    ltv: 80,
    deposit: '20%',
    term: '25 yrs',
    termAr: '25 سنة',
    note: 'First UAE freehold home · salaried or self-employed',
    noteAr: 'المسكن الأول للتملك الحر في الإمارات · موظفين وأصحاب أعمال',
  },
  {
    key: 'national',
    label: 'UAE National',
    labelAr: 'مواطن إماراتي',
    ltv: 85,
    deposit: '15%',
    term: '25 yrs',
    termAr: '25 سنة',
    note: 'Highest CBUAE first-home cap · Islamic & conventional',
    noteAr: 'أعلى سقف تمويل من المصرف المركزي · تمويل إسلامي وتقليدي',
  },
  {
    key: 'expat-prime',
    label: 'Expat >5M',
    labelAr: 'مقيم > 5م',
    ltv: 70,
    deposit: '30%',
    term: '25 yrs',
    termAr: '25 سنة',
    note: 'Luxury villas & prime penthouses above AED 5,000,000',
    noteAr: 'الفلل الفاخرة والعقارات التي تتجاوز 5 ملايين درهم',
  },
  {
    key: 'nonres',
    label: 'Non-Resident',
    labelAr: 'غير مقيم',
    ltv: 60,
    deposit: '40–50%',
    term: '15–25 yrs',
    termAr: '15–25 سنة',
    note: 'Remote pre-approval across selected UAE freehold lenders',
    noteAr: 'موافقة مبدئية عن بُعد من بنوك إماراتية مختارة',
  },
] as const;

function LtvCompassCard({ isAr }: { isAr?: boolean }) {
  const [idx, setIdx] = useState(0);
  const p = LTV_PROFILES[idx];
  const r = 46;
  const circ = 2 * Math.PI * r;
  const dash = circ * (1 - p.ltv / 100);

  return (
    <div className="bih-card" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="bih-card__head">
        <span className="bih-badge">
          <img src="/brand/icon.svg" alt="" width={16} height={16} className="h-4 w-4" />
          <span>{isAr ? 'بوصلة نسب التمويل LTV' : 'CBUAE LTV Compass'}</span>
        </span>
        <span className="num text-[11px] font-semibold text-[#fad04e]">
          {isAr ? '24 بنكاً إماراتياً' : '24 UAE Banks'}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <div className="relative grid h-[112px] w-[112px] shrink-0 place-items-center">
          <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="56" cy="56" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8.5" />
            <motion.circle
              cx="56"
              cy="56"
              r={r}
              fill="none"
              stroke="url(#bih-ltv-grad)"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeDasharray={circ}
              animate={{ strokeDashoffset: dash }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            />
            <defs>
              <linearGradient id="bih-ltv-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1df0b6" />
                <stop offset="100%" stopColor="#fad04e" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="num font-display text-[26px] font-extrabold leading-none text-white" dir="ltr">
              {p.ltv}%
            </span>
            <span className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#fad04e]">
              {isAr ? 'أقصى تمويل' : 'MAX LTV'}
            </span>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="bih-stat">
              <span className="bih-stat__k">{isAr ? 'أقل دفعة' : 'Min Deposit'}</span>
              <strong className="bih-stat__v num text-[#fad04e]" dir="ltr">
                {p.deposit}
              </strong>
            </div>
            <div className="bih-stat">
              <span className="bih-stat__k">{isAr ? 'أقصى مدة' : 'Max Tenure'}</span>
              <strong className="bih-stat__v text-[#1df0b6]">{isAr ? p.termAr : p.term}</strong>
            </div>
          </div>
          <p className="text-[11.5px] leading-snug text-white/80">{isAr ? p.noteAr : p.note}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={isAr ? 'اختر فئة المشتري' : 'Select buyer LTV profile'}>
        {LTV_PROFILES.map((item, i) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
            className={`bih-tab ${i === idx ? 'is-active' : ''}`}
          >
            {isAr ? item.labelAr : item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. Live 3M EIBOR & 24-Bank KFS Structuring Radar (/rates/*, /hot-offers)
   -------------------------------------------------------------------------- */
const RATE_TRACKS = [
  {
    key: 'fixed',
    label: 'Fixed 1–5 Yr',
    head: 'Fixed-to-Revert Margin Audit',
    items: [
      ['Intro Fixed Term', 'Predictable EMI for 1, 3 or 5 yrs'],
      ['Post-Fixed Revert', '3M EIBOR + contractual margin & floor'],
      ['Total-Cost Check', 'Modelled across your holding period'],
    ],
  },
  {
    key: 'islamic',
    label: 'Islamic Ijara',
    head: 'Shariah-Compliant Home Finance',
    items: [
      ['Structures', 'Ijara & Murabaha across UAE Islamic banks'],
      ['Profit Rate Audit', 'Compared on equal total-cost footing'],
      ['Takaful Review', 'Property & life Takaful terms checked'],
    ],
  },
  {
    key: 'buyout',
    label: 'Buyout Cap',
    head: 'CBUAE Early-Settlement Protection',
    items: [
      ['Statutory Exit Cap', '1% of balance or AED 10,000 (lower)'],
      ['Liability Letter', 'Coordinated directly between banks'],
      ['Broker Fee', 'AED 0 advisory fee to you'],
    ],
  },
] as const;

const RATE_TRACKS_AR = [
  {
    key: 'fixed',
    label: 'ثابت 1–5 سنوات',
    head: 'تدقيق هامش ما بعد الفترة الثابتة',
    items: [
      ['الفترة الثابتة', 'قسط ثابت لسنة أو 3 أو 5 سنوات'],
      ['بعد انتهاء التثبيت', 'إيبور لـ3 أشهر + الهامش التعاقدي والحد الأدنى'],
      ['التكلفة الإجمالية', 'محسوبة على مدة احتفاظك بالعقار'],
    ],
  },
  {
    key: 'islamic',
    label: 'إجارة إسلامية',
    head: 'تمويل سكني متوافق مع الشريعة',
    items: [
      ['الهياكل', 'إجارة ومرابحة لدى البنوك الإسلامية'],
      ['معدل الربح', 'مقارنة على أساس التكلفة الإجمالية'],
      ['التكافل', 'مراجعة شروط تكافل العقار والحياة'],
    ],
  },
  {
    key: 'buyout',
    label: 'سقف نقل التمويل',
    head: 'حماية السداد المبكر من المصرف المركزي',
    items: [
      ['سقف رسوم الخروج', '1% من الرصيد أو 10,000 درهم (أيهما أقل)'],
      ['خطاب المديونية', 'تنسيق مباشر بين البنكين'],
      ['رسوم الوساطة', '0 درهم عليك'],
    ],
  },
] as const;

function EiborPulseCard({ isAr }: { isAr?: boolean }) {
  const { data } = useBenchmark();
  const [tab, setTab] = useState(0);
  const tracks = isAr ? RATE_TRACKS_AR : RATE_TRACKS;
  const current = tracks[tab];
  const eibor3m = `${(Number.isFinite(data.latest.threeMonth) ? data.latest.threeMonth : 4.21).toFixed(2)}%`;

  return (
    <div className="bih-card" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="bih-card__head">
        <span className="bih-badge">
          <Landmark size={14} className="text-[#1df0b6]" aria-hidden="true" />
          <span>{isAr ? 'رادار عروض 24 بنكاً' : '24-Bank KFS Radar'}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1df0b6]/30 bg-[#065e49]/40 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1df0b6]" aria-hidden="true" />
          <span>{isAr ? 'إيبور 3 أشهر' : '3M EIBOR'}</span>
          <strong className="num text-[#fad04e]">{eibor3m}</strong>
        </span>
      </div>

      <p className="mt-3.5 font-display text-[14.5px] font-bold text-white">{current.head}</p>

      <div className="mt-3 space-y-2">
        {current.items.map(([k, v]) => (
          <div
            key={k}
            className="flex items-center justify-between gap-3 rounded-[11px] border border-white/10 bg-white/[0.045] px-3 py-2"
          >
            <span className="shrink-0 text-[11px] font-bold text-[#fad04e]">{k}</span>
            <span className="truncate text-end text-[11px] text-white/85">{v}</span>
          </div>
        ))}
      </div>

      <div className="mt-3.5 flex flex-wrap gap-1.5" role="tablist" aria-label={isAr ? 'اختر هيكل السعر' : 'Select rate structure'}>
        {tracks.map((t, i) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={i === tab}
            onClick={() => setTab(i)}
            className={`bih-tab ${i === tab ? 'is-active' : ''}`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. Interactive 50% DBR & 5% Card-Limit Stress Meter (/calculators/*, /tools/*, /affordability/*)
   -------------------------------------------------------------------------- */
function DbrMeterCard({ isAr }: { isAr?: boolean }) {
  const T = (en: string, ar: string) => (isAr ? ar : en);
  const [cardsOpen, setCardsOpen] = useState(true);
  const dbrPct = cardsOpen ? 46 : 33;
  const mortgageRoom = cardsOpen ? 31 : 44;
  const cardShare = cardsOpen ? 15 : 2;

  return (
    <div className="bih-card" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="bih-card__head">
        <span className="bih-badge">
          <TrendingDown size={14} className="text-[#fad04e]" aria-hidden="true" />
          <span>{T('CBUAE 50% DBR Simulator', 'محاكي نسبة عبء الدين 50%')}</span>
        </span>
        <span className="num rounded-full border border-[#fad04e]/30 bg-[#fad04e]/12 px-2 py-0.5 text-[10px] font-bold text-[#fad04e]">
          {T('5% Card Rule', 'قاعدة البطاقات 5%')}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/65">
              {T('Illustrative DBR Utilization', 'استخدام توضيحي لعبء الدين')}
            </p>
            <p className="num mt-0.5 font-display text-[28px] font-extrabold leading-none text-white">
              <bdi>{dbrPct}%</bdi> <span className="text-[13px] font-semibold text-white/55">{T('/ 50% cap', '/ الحد 50%')}</span>
            </p>
          </div>
          <span className="rounded-full bg-[#0e9e77]/25 px-2.5 py-1 text-[10.5px] font-bold text-[#1df0b6]">
            {isAr ? `هامش ${50 - dbrPct}%` : `${50 - dbrPct}% headroom`}
          </span>
        </div>

        {/* Live Animated Segmented DBR Bar */}
        <div className="h-3 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
          <div className="flex h-full w-full gap-0.5">
            <motion.span
              className="h-full rounded-s-full bg-gradient-to-r from-[#0e9e77] to-[#1df0b6]"
              animate={{ width: `${mortgageRoom * 2}%` }}
              transition={{ type: 'spring', stiffness: 210, damping: 24 }}
            />
            <motion.span
              className="h-full rounded-e-full bg-[#fad04e]"
              animate={{ width: `${cardShare * 2}%` }}
              transition={{ type: 'spring', stiffness: 210, damping: 24 }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-white/80">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#1df0b6]" /> {T('Mortgage capacity', 'قدرة التمويل')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#fad04e]" /> {T('5% credit-card limit load', 'عبء 5% من حدود البطاقات')}
          </span>
        </div>

        {/* Interactive Card-Limit Toggle */}
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setCardsOpen(true)}
            aria-pressed={cardsOpen}
            className={`bih-tab justify-center ${cardsOpen ? 'is-active' : ''}`}
          >
            <CreditCard size={12} aria-hidden="true" /> {T('Unused Cards Open', 'بطاقات غير مستخدمة مفتوحة')}
          </button>
          <button
            type="button"
            onClick={() => setCardsOpen(false)}
            aria-pressed={!cardsOpen}
            className={`bih-tab justify-center ${!cardsOpen ? 'is-active' : ''}`}
          >
            <Sparkles size={12} aria-hidden="true" /> {T('Limits Reduced', 'تخفيض الحدود')}
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. Off-Plan & Community Transfer Milestone Rail (/handover/*, /areas/*, /communities/*)
   -------------------------------------------------------------------------- */
const HANDOVER_STAGES = [
  { code: '01', title: '8–12 Wks Ahead', badge: 'Pre-Approval', detail: 'Lock eligibility across 24 UAE banks before the developer completion notice lands.' },
  { code: '02', title: 'APL & Oqood Check', badge: '50% → 80% LTV', detail: 'Verify tower listing on lender Approved Project Lists as construction reaches handover.' },
  { code: '03', title: 'Fresh Valuation', badge: 'Market Value', detail: 'Independent bank valuation confirms final completion LTV and any equity gain.' },
  { code: '04', title: 'DLD Trustee Keys', badge: 'Title Deed', detail: 'Manager’s cheques released to developer or seller; Title Deed issued on transfer day.' },
] as const;

const HANDOVER_STAGES_AR = [
  { code: '01', title: 'قبل 8–12 أسبوعاً', badge: 'موافقة مبدئية', detail: 'ثبّت أهليتك لدى 24 بنكاً قبل وصول إشعار الإنجاز من المطوّر.' },
  { code: '02', title: 'قائمة المشاريع المعتمدة', badge: 'من 50% إلى 80%', detail: 'نتحقق من إدراج البرج في قوائم المشاريع المعتمدة لدى البنوك مع اقتراب التسليم.' },
  { code: '03', title: 'تقييم جديد', badge: 'القيمة السوقية', detail: 'تقييم مستقل من البنك يحدد نسبة التمويل النهائية وأي زيادة في حقوق الملكية.' },
  { code: '04', title: 'مفاتيح أمين التسجيل', badge: 'سند الملكية', detail: 'تُسلَّم الشيكات المصرفية للمطوّر أو البائع ويصدر سند الملكية يوم النقل.' },
] as const;

function HandoverRailCard({ isAr }: { isAr?: boolean }) {
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const stages = isAr ? HANDOVER_STAGES_AR : HANDOVER_STAGES;
  const s = stages[step];

  return (
    <div className="bih-card" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="bih-card__head">
        <span className="bih-badge">
          <KeyRound size={14} className="text-[#fad04e]" aria-hidden="true" />
          <span>{isAr ? 'مسار التسليم ودائرة الأراضي' : 'Handover & DLD Rail'}</span>
        </span>
        <span className="num text-[11px] font-semibold text-[#1df0b6]">{isAr ? '7 إمارات' : '7 Emirates'}</span>
      </div>

      <div className="mt-3.5 grid grid-cols-4 gap-1.5" role="tablist" aria-label={isAr ? 'اختر مرحلة النقل' : 'Select transfer milestone'}>
        {stages.map((st, i) => (
          <button
            key={st.code}
            type="button"
            role="tab"
            aria-selected={i === step}
            onClick={() => setStep(i)}
            className={`rounded-[11px] border px-2 py-2 text-center transition ${
              i === step
                ? 'border-[#fad04e]/60 bg-gradient-to-b from-[#fad04e]/20 to-[#0e6954]/25 text-white'
                : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white'
            }`}
          >
            <span className="num block font-mono text-[10px] font-bold text-[#fad04e]">{st.code}</span>
            <span className="mt-0.5 block truncate text-[9.5px] font-semibold">{st.badge}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={s.code}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-3 rounded-[13px] border border-white/12 bg-white/[0.045] p-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-[14px] font-bold text-white">{s.title}</p>
            <span className="rounded-full bg-[#0e9e77]/25 px-2.5 py-0.5 text-[10px] font-bold text-[#1df0b6]">
              {s.badge}
            </span>
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-white/80">{s.detail}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* --------------------------------------------------------------------------
   5. Betterway 360° Advisory, Governance, Partner & Portal Protocol Deck
   -------------------------------------------------------------------------- */
const PROTOCOL_SETS: Record<'advisory' | 'partners' | 'portal', {
  title: string;
  pill: string;
  tabs: { label: string; headline: string; points: string[] }[];
}> = {
  advisory: {
    title: 'Betterway Advisory Protocol',
    pill: `DET #${LICENCE.number}`,
    tabs: [
      {
        label: 'Independent',
        headline: 'Whole-of-Market UAE Panel',
        points: [
          '24 licensed conventional & Islamic UAE banks compared side by side',
          'AED 0 broker fee charged to buyers — lender-paid on completion',
          'Same dedicated Dubai advisor from pre-screen to DLD Title Deed',
        ],
      },
      {
        label: 'Compliance',
        headline: 'CBUAE & DLD Safeguards',
        points: [
          '50% DBR & 5% credit-card limit rule verified before credit pull',
          'Key Facts Statement (KFS), revert margin & floor audited line by line',
          'Form F mortgage & valuation protection clauses structured upfront',
        ],
      },
      {
        label: 'Security',
        headline: 'Encrypted Document Vault',
        points: [
          'Single encrypted intake reused cleanly across shortlisted lenders',
          'Strict UAE Federal PDPL confidentiality on income & ID records',
          'No unsolicited third-party sharing or credit bureau spam',
        ],
      },
    ],
  },
  partners: {
    title: 'BetterHub · RERA Agency Desk',
    pill: 'Partner Protocol',
    tabs: [
      {
        label: 'Pre-Screen',
        headline: 'Financing-Ready Buyers Fast',
        points: [
          'Verify buyer 50% DBR, deposit & 4% DLD cash before viewings',
          'Protect Form F timelines against valuation or policy surprises',
          'Co-branded UAE mortgage calculators ready for agency teams',
        ],
      },
      {
        label: 'Tracking',
        headline: 'Live Milestone Visibility',
        points: [
          'Shared visibility from pre-approval through bank valuation & FOL',
          'Direct escalation desk for complex salaried or non-resident files',
          'Seamless trustee-office coordination on transfer day',
        ],
      },
    ],
  },
  portal: {
    title: 'BetterVault · Client Workspace',
    pill: 'Encrypted OS',
    tabs: [
      {
        label: 'Vault',
        headline: 'One Encrypted Document Set',
        points: [
          'Emirates ID, passport, 6-month statements & income verified once',
          'Zero repeated paperwork across shortlisted UAE lenders',
          'Live milestone progression from pre-approval to DLD keys',
        ],
      },
      {
        label: 'Sign-Off',
        headline: 'Written KFS & Closing Pack',
        points: [
          'Side-by-side written KFS & total-cost schedule stored securely',
          'Itemized transfer-day manager’s cheque & DLD fee sheet',
          'Post-closing fixed-to-revert refinance monitoring',
        ],
      },
    ],
  },
};

const ADVISORY_AR: (typeof PROTOCOL_SETS)['advisory'] = {
  title: 'بروتوكول بيترواي الاستشاري',
  pill: `ترخيص ${LICENCE.number}`,
  tabs: [
    {
      label: 'مستقل',
      headline: 'لوحة تغطي السوق الإماراتي كاملاً',
      points: [
        'مقارنة 24 بنكاً تقليدياً وإسلامياً مرخصاً جنباً إلى جنب',
        'رسوم وساطة 0 درهم على المشتري، يدفعها البنك عند الإتمام',
        'مستشار واحد في دبي من الفحص الأولي حتى سند الملكية',
      ],
    },
    {
      label: 'الامتثال',
      headline: 'ضمانات المصرف المركزي ودائرة الأراضي',
      points: [
        'التحقق من نسبة عبء الدين 50% وقاعدة البطاقات 5% قبل أي استعلام ائتماني',
        'مراجعة بيان الحقائق الأساسية والهامش والحد الأدنى بنداً بنداً',
        'صياغة بنود حماية التمويل والتقييم في النموذج F مسبقاً',
      ],
    },
    {
      label: 'الأمان',
      headline: 'خزنة مستندات مشفرة',
      points: [
        'ملف واحد مشفر يُستخدم لدى البنوك المختارة فقط',
        'سرية تامة لبيانات الدخل والهوية وفق قانون حماية البيانات الاتحادي',
        'لا مشاركة مع أطراف ثالثة ولا استعلامات ائتمانية غير ضرورية',
      ],
    },
  ],
};

function AdvisoryProtocolCard({ mode, isAr }: { mode: 'advisory' | 'partners' | 'portal'; isAr?: boolean }) {
  const cfg = isAr && mode === 'advisory' ? ADVISORY_AR : PROTOCOL_SETS[mode];
  const [idx, setIdx] = useState(0);
  const current = cfg.tabs[idx] ?? cfg.tabs[0];

  return (
    <div className="bih-card" dir={isAr && mode === 'advisory' ? 'rtl' : 'ltr'}>
      <div className="bih-card__head">
        <span className="bih-badge">
          {mode === 'portal' ? (
            <Lock size={14} className="text-[#1df0b6]" aria-hidden="true" />
          ) : mode === 'partners' ? (
            <Building2 size={14} className="text-[#fad04e]" aria-hidden="true" />
          ) : (
            <ShieldCheck size={14} className="text-[#1df0b6]" aria-hidden="true" />
          )}
          <span>{cfg.title}</span>
        </span>
        <span className="num rounded-full border border-[#fad04e]/30 bg-[#fad04e]/12 px-2 py-0.5 text-[10px] font-bold text-[#fad04e]">
          {cfg.pill}
        </span>
      </div>

      <p className="mt-3.5 font-display text-[15px] font-bold text-white">{current.headline}</p>

      <ul className="mt-3 space-y-2">
        {current.points.map((pt) => (
          <li key={pt} className="flex items-start gap-2 text-[11.5px] leading-snug text-white/85">
            <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-[#1df0b6]" aria-hidden="true" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={cfg.title}>
        {cfg.tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
            className={`bih-tab ${i === idx ? 'is-active' : ''}`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Context-aware interactive Betterway Mortgage Hero Showcase mounted on inner page heroes,
 * selecting a distinct customized mortgage widget per site section while preserving 100%
 * visual consistency in Betterway's Gloss-Obsidian, Emerald & Sovereign Gold system.
 */
export default function InnerHeroShowcase({
  variant,
  isAr = false,
}: {
  variant?: InnerShowcaseVariant;
  isAr?: boolean;
}) {
  const pathname = usePathname() || '/';
  const resolved = variant ?? inferVariant(pathname);

  if (resolved === 'reviews') {
    return (
      <div className="min-w-0 w-full">
        <HeroTestimonialDrawer />
      </div>
    );
  }
  if (resolved === 'ltv') return <LtvCompassCard isAr={isAr} />;
  if (resolved === 'rates') return <EiborPulseCard isAr={isAr} />;
  if (resolved === 'calculators') {
    // Each calculator page previews its own result; the index and affordability pages keep the DBR meter.
    const m = /^\/(?:ar\/)?(?:calculators|tools)\/([a-z0-9-]+)/.exec(pathname);
    if (m && hasCalcPreview(m[1])) return <CalcPreviewCard key={m[1]} slug={m[1]} isAr={isAr} />;
    return <DbrMeterCard isAr={isAr} />;
  }
  if (resolved === 'handover') return <HandoverRailCard isAr={isAr} />;
  if (resolved === 'partners') return <AdvisoryProtocolCard mode="partners" />;
  if (resolved === 'portal') return <AdvisoryProtocolCard mode="portal" />;
  return <AdvisoryProtocolCard mode="advisory" isAr={isAr} />;
}
