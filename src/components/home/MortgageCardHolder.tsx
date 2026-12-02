'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check, Clock } from 'lucide-react';

/**
 * "Mortgage card holder": a stitched leather pocket holding a fanned deck of cards for what
 * UAE banks ask for. Built from two 21st.dev components, restyled to the brand:
 * - Card Folder (beui.dev, starc007): the stitched sleeve the cards sit in.
 * - Hover Stack (Hyperiux): the hovered card lifts and straightens, neighbours push aside.
 *
 * Three tabs swap the deck (documents, bank checks, cards and loans). When nobody is hovering,
 * the deck slowly presents one card at a time so the holder reads even on touch screens.
 * All geometry is in container query units of the panel, so it scales with the hero.
 */

type L = { en: string; ar: string };
type Variant = 'id' | 'passport' | 'paper' | 'seal' | 'metric' | 'black' | 'gold' | 'emerald' | 'silver' | 'pearl';
type Card = { key: string; variant: Variant; kicker: L; title: L; value?: string; foot?: L; caption: L; ready?: boolean };
type Tab = { key: string; label: L; summary: L; cards: Card[] };

const l = (en: string, ar: string): L => ({ en, ar });

const TABS: Tab[] = [
  {
    key: 'docs',
    label: l('Documents', 'المستندات'),
    summary: l('4 of 5 ready for submission', '4 من 5 جاهزة للتقديم'),
    cards: [
      { key: 'eid', variant: 'id', kicker: l('Identity', 'الهوية'), title: l('Emirates ID', 'الهوية الإماراتية'), value: '784-••••-•••••••-•', ready: true,
        caption: l('Front and back, valid for the life of the application.', 'الوجهان، وسارية طوال فترة الطلب.') },
      { key: 'pp', variant: 'passport', kicker: l('Identity', 'الهوية'), title: l('Passport & visa', 'جواز السفر والإقامة'), foot: l('Residence visa page', 'صفحة الإقامة'), ready: true,
        caption: l('Passport with at least six months’ validity and the residence visa page.', 'جواز سفر صالح ستة أشهر على الأقل مع صفحة الإقامة.') },
      { key: 'sal', variant: 'paper', kicker: l('Income', 'الدخل'), title: l('Salary certificate', 'شهادة الراتب'), foot: l('Addressed to the bank', 'موجهة إلى البنك'), ready: true,
        caption: l('Dated within 30 days, on letterhead, showing basic pay and allowances.', 'بتاريخ لا يتجاوز 30 يوماً على ورق الشركة، تبين الراتب الأساسي والبدلات.') },
      { key: 'stm', variant: 'paper', kicker: l('Income', 'الدخل'), title: l('Bank statements', 'كشوف الحساب'), foot: l('Last 6 months', 'آخر 6 أشهر'), ready: true,
        caption: l('Six months, stamped or e-statements, showing the salary credit each month.', 'ستة أشهر مختومة أو إلكترونية، يظهر فيها إيداع الراتب شهرياً.') },
      { key: 'deed', variant: 'seal', kicker: l('Property', 'العقار'), title: l('MOU or title deed', 'مذكرة التفاهم أو سند الملكية'), foot: l('Form F · SPA for off-plan', 'نموذج F · عقد البيع للمشاريع'), ready: false,
        caption: l('Needed once a property is chosen: Form F for resale, SPA for off-plan.', 'مطلوب بعد اختيار العقار: نموذج F لإعادة البيع، وعقد البيع للمشاريع قيد الإنشاء.') },
    ],
  },
  {
    key: 'checks',
    label: l('Bank checks', 'شروط البنوك'),
    summary: l('What every UAE lender tests', 'ما يفحصه كل بنك في الإمارات'),
    cards: [
      { key: 'dbr', variant: 'metric', kicker: l('CBUAE cap', 'سقف المصرف المركزي'), title: l('Debt burden', 'عبء الدين'), value: '50%',
        caption: l('All monthly debt, including the new mortgage, must stay within half your income.', 'يجب ألا تتجاوز كل الالتزامات الشهرية، ومنها الرهن الجديد، نصف دخلك.') },
      { key: 'ltv', variant: 'metric', kicker: l('First home · expat', 'أول منزل · وافد'), title: l('Loan to value', 'نسبة التمويل'), value: '80%',
        caption: l('Up to AED 5M; 85% for UAE nationals. Lower above AED 5M and for second homes.', 'حتى 5 ملايين درهم؛ و85% للمواطنين. أقل فوق 5 ملايين وللمنزل الثاني.') },
      { key: 'term', variant: 'metric', kicker: l('CBUAE maximum', 'الحد الأقصى'), title: l('Max term, years', 'أقصى مدة بالسنوات'), value: '25',
        caption: l('The longest mortgage term permitted under Central Bank rules.', 'أطول مدة رهن يسمح بها المصرف المركزي.') },
      { key: 'aecb', variant: 'metric', kicker: l('Credit bureau', 'مكتب الائتمان'), title: l('AECB report', 'تقرير الاتحاد للمعلومات الائتمانية'), value: 'AECB',
        caption: l('Banks pull your credit report. Late payments and high card use weigh on approval.', 'تطلع البنوك على تقريرك الائتماني، والتأخر في السداد يؤثر على الموافقة.') },
      { key: 'age', variant: 'metric', kicker: l('At loan maturity', 'عند نهاية التمويل'), title: l('Age limit', 'حد العمر'), value: '65',
        caption: l('Most banks want the loan repaid by about 65 if salaried, 70 if self-employed.', 'تشترط معظم البنوك السداد قبل سن 65 للموظفين و70 لأصحاب الأعمال تقريباً.') },
    ],
  },
  {
    key: 'cards',
    label: l('Cards & loans', 'البطاقات والقروض'),
    summary: l('What banks count as debt', 'ما تحتسبه البنوك كديون'),
    cards: [
      { key: 'cc1', variant: 'black', kicker: l('Credit card', 'بطاقة ائتمان'), title: l('Signature', 'سيجنتشر'), value: '•••• 4821', foot: l('Limit AED 50,000', 'الحد 50,000 درهم'),
        caption: l('About 5% of each card limit counts as monthly debt, used or not: AED 2,500 here.', 'يُحتسب نحو 5% من حد كل بطاقة كدين شهري حتى لو لم تُستخدم: 2,500 درهم هنا.') },
      { key: 'cc2', variant: 'gold', kicker: l('Credit card', 'بطاقة ائتمان'), title: l('Platinum', 'بلاتينيوم'), value: '•••• 1097', foot: l('Limit AED 20,000', 'الحد 20,000 درهم'),
        caption: l('Closing cards you no longer use before applying can raise your borrowing power.', 'إغلاق البطاقات غير المستخدمة قبل التقديم قد يرفع قدرتك على الاقتراض.') },
      { key: 'pl', variant: 'emerald', kicker: l('Personal loan', 'قرض شخصي'), title: l('Instalment', 'القسط'), value: 'AED 3,200', foot: l('per month', 'شهرياً'),
        caption: l('Existing loan instalments count in full towards the 50% debt burden cap.', 'تُحتسب أقساط القروض القائمة بالكامل ضمن سقف 50%.') },
      { key: 'auto', variant: 'silver', kicker: l('Auto loan', 'قرض سيارة'), title: l('Instalment', 'القسط'), value: 'AED 1,850', foot: l('per month', 'شهرياً'),
        caption: l('A car loan ending soon may be excluded if fewer than a few payments remain.', 'قد يُستثنى قرض السيارة القريب من نهايته إذا تبقت أقساط قليلة.') },
      { key: 'sal', variant: 'pearl', kicker: l('Salary account', 'حساب الراتب'), title: l('Salary transfer', 'تحويل الراتب'), value: '•••• 6630', foot: l('Optional with some banks', 'اختياري لدى بعض البنوك'),
        caption: l('Some offers need your salary moved to the lender; others do not. We compare both.', 'بعض العروض تشترط تحويل الراتب وبعضها لا. نقارن الخيارين.') },
    ],
  },
];

// Fan geometry, in cqw of the panel.
const CARD_W = 25;
const STEP = 14.2;
const BASE_ROT = [-7, -3.5, 0, 3.5, 7];
const BASE_Y = [2.2, 0.6, 0, 0.6, 2.2];
const LIFT = 5.5;
const PUSH = 4.5;

export default function MortgageCardHolder({ lang }: { lang: 'en' | 'ar' }) {
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [hovering, setHovering] = useState(false);
  const [entering, setEntering] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const t = TABS[tab];
  const rtl = lang === 'ar';

  // Attract mode: present one card at a time while nobody interacts and the hero is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!visible || document.hidden || hovering) return;
      setActive((a) => (a === null ? 0 : (a + 1) % t.cards.length));
    }, 3400);
    return () => { window.clearInterval(id); io.disconnect(); };
  }, [hovering, t.cards.length]);

  const switchTab = (i: number) => {
    if (i === tab) return;
    setTab(i);
    setActive(null);
    setEntering(true);
    window.setTimeout(() => setEntering(false), 40);
  };

  const n = t.cards.length;
  const startX = (100 - (CARD_W + STEP * (n - 1))) / 2;
  const style = (i: number): CSSProperties => {
    let x = startX + i * STEP;
    let y = BASE_Y[i] ?? 0;
    let r = BASE_ROT[i] ?? 0;
    let s = 1;
    let z = i + 1;
    if (active !== null) {
      if (i < active) x -= PUSH;
      if (i > active) x += PUSH;
      if (i === active) { y = -LIFT; r = 0; s = 1.05; z = 20; }
    }
    if (entering) y += 22; // tucked inside the pocket, then rises
    if (rtl) { x = 100 - CARD_W - x; r = -r; }
    return {
      transform: `translate3d(${x}cqw, ${y}cqw, 0) rotate(${r}deg) scale(${s})`,
      zIndex: z,
      transitionDelay: entering ? '0ms' : `${i * 35}ms`,
    };
  };

  const shown = active !== null ? t.cards[active] : null;

  return (
    <div
      ref={rootRef}
      className="bwc"
      dir={rtl ? 'rtl' : 'ltr'}
      onPointerEnter={(e) => { if (e.pointerType !== 'touch') setHovering(true); }}
      onPointerLeave={() => { setHovering(false); }}
    >
      <div className="bwc-head">
        <div className="bwc-title">
          <span className="bwc-eyebrow">{rtl ? 'محفظة الرهن العقاري' : 'Mortgage card holder'}</span>
          <span className="bwc-summary">{t.summary[lang]}</span>
        </div>
        <div className="bwc-tabs" role="tablist" aria-label={rtl ? 'محتويات المحفظة' : 'Card holder contents'}>
          {TABS.map((x, i) => (
            <button key={x.key} type="button" role="tab" aria-selected={i === tab} className={`bwc-tab ${i === tab ? 'is-on' : ''}`} onClick={() => switchTab(i)}>
              {x.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="bwc-deck" role="tabpanel" aria-label={t.label[lang]}>
        {t.cards.map((c, i) => (
          <button
            key={`${t.key}-${c.key}`}
            type="button"
            className={`bwc-card bwc-card--${c.variant} ${active === i ? 'is-active' : ''}`}
            style={style(i)}
            aria-label={`${c.title[lang]}. ${c.caption[lang]}`}
            onPointerEnter={(e) => { if (e.pointerType !== 'touch') setActive(i); }}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <CardFace c={c} lang={lang} />
          </button>
        ))}
      </div>

      {/* Stitched sleeve in front of the cards (Card Folder). */}
      <div className="bwc-pocket" aria-hidden="true">
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="bwc-pocket__shape">
          <defs>
            <linearGradient id="bwc-leather" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a6f55" />
              <stop offset="0.5" stopColor="#065a46" />
              <stop offset="1" stopColor="#04463a" />
            </linearGradient>
          </defs>
          <path d="M0 16C14 7 30 4 48 4H120C146 4 162 16 178 30L186 37C194 44 206 44 214 37L222 30C238 16 254 4 280 4H352C370 4 386 7 400 16V120H0Z" fill="url(#bwc-leather)" />
          <path d="M0 16C14 7 30 4 48 4H120C146 4 162 16 178 30L186 37C194 44 206 44 214 37L222 30C238 16 254 4 280 4H352C370 4 386 7 400 16" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M8 23C20 15 34 12 50 12H119C142 12 157 23 172 36L182 45C193 54 207 54 218 45L228 36C243 23 258 12 281 12H350C366 12 380 15 392 23" fill="none" stroke="rgba(255,255,255,0.32)" strokeDasharray="4 4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="bwc-caption" aria-live="polite">
          {shown ? (
            <>
              <b>{shown.title[lang]}</b>
              <span>{shown.caption[lang]}</span>
            </>
          ) : (
            <>
              <b>{t.label[lang]}</b>
              <span>{rtl ? 'اختر بطاقة لمعرفة ما يطلبه البنك.' : 'Select a card to see what the bank looks for.'}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function CardFace({ c, lang }: { c: Card; lang: 'en' | 'ar' }) {
  const isPayment = c.variant === 'black' || c.variant === 'gold' || c.variant === 'emerald' || c.variant === 'silver' || c.variant === 'pearl';
  return (
    <span className="bwc-face">
      <span className="bwc-face__top">
        <span className="bwc-kicker">{c.kicker[lang]}</span>
        {c.ready !== undefined && (
          <span className={`bwc-status ${c.ready ? 'is-ready' : ''}`}>
            {c.ready ? <Check /> : <Clock />}
          </span>
        )}
        {isPayment && <span className="bwc-chip" />}
      </span>
      {c.variant === 'paper' || c.variant === 'seal' ? (
        <span className="bwc-lines" aria-hidden="true"><i /><i /><i /></span>
      ) : null}
      {c.variant === 'passport' && <span className="bwc-emblem" aria-hidden="true" />}
      <span className="bwc-face__bottom">
        {c.value && <span className={`bwc-value ${c.variant === 'metric' ? 'is-big' : ''}`}>{c.value}</span>}
        <span className="bwc-name">{c.title[lang]}</span>
        {c.foot && <span className="bwc-foot">{c.foot[lang]}</span>}
      </span>
      {c.variant === 'seal' && <span className="bwc-seal" aria-hidden="true" />}
    </span>
  );
}
