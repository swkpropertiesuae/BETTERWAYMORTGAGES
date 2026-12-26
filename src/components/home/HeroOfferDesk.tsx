'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { animate } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { ArrowUpRight } from 'lucide-react';
import snapshot from '@/data/eibor-snapshot.json';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { cashToClose, emi, ILLUSTRATIVE_RATE as RATE } from '@/lib/math';
import type { LocaleCode } from '@/data/i18n';

/** Tenure: the same default as the site's mortgage calculator. */
const YEARS = 25;
const MIN = 750_000;
const MAX = 15_000_000;
const STEP = 50_000;
const PRESETS = [1_500_000, 2_500_000, 4_000_000, 7_500_000];

type Profile = 'expat' | 'national' | 'nonres';

/** The /get-started wizard's residency keys, so the visitor's choice carries over. */
const RESIDENCY: Record<Profile, string> = { expat: 'resident', national: 'national', nonres: 'non-resident' };

/** CBUAE first-home caps (src/data/site.ts LTV_RULES). Non-residents follow lender policy; 50% is the cautious end. */
function ltvFor(profile: Profile, price: number) {
  if (profile === 'nonres') return 50;
  if (profile === 'national') return price <= 5_000_000 ? 85 : 75;
  return price <= 5_000_000 ? 80 : 70;
}

type Copy = {
  label: string;
  eibor: string;
  profiles: Record<Profile, string>;
  price: string;
  monthly: string;
  loan: string;
  down: string;
  cash: string;
  ltv: (n: number) => string;
  cta: string;
  note: string;
  perMonth: string;
};

const COPY: Record<LocaleCode, Copy> = {
  en: {
    label: 'Your mortgage in ten seconds',
    eibor: '3M EIBOR',
    profiles: { expat: 'UAE resident', national: 'UAE national', nonres: 'Non-resident' },
    price: 'Property price',
    monthly: 'Estimated monthly payment',
    loan: 'Loan',
    down: 'Down payment',
    cash: 'Cash to close',
    ltv: (n) => `${n}% financed`,
    cta: 'Get written offers from 24 banks',
    note: `Illustration at ${RATE}% over ${YEARS} years, not an offer. Cash to close includes DLD 4%, registration, trustee, valuation and 2% agency fee.`,
    perMonth: '/mo',
  },
  ar: {
    label: 'تمويلك العقاري في عشر ثوانٍ',
    eibor: 'إيبور 3 أشهر',
    profiles: { expat: 'مقيم', national: 'مواطن', nonres: 'غير مقيم' },
    price: 'سعر العقار',
    monthly: 'القسط الشهري التقديري',
    loan: 'التمويل',
    down: 'الدفعة الأولى',
    cash: 'النقد المطلوب',
    ltv: (n) => `تمويل ${n}%`,
    cta: 'احصل على عروض مكتوبة من 24 بنكاً',
    note: `مثال توضيحي بمعدل ${RATE}% لمدة ${YEARS} سنة وليس عرضاً. يشمل النقد المطلوب رسوم الأراضي 4% والتسجيل والأمين والتقييم وعمولة الوسيط 2%.`,
    perMonth: '/شهرياً',
  },
  ru: {
    label: 'Ваша ипотека за десять секунд',
    eibor: 'EIBOR 3М',
    profiles: { expat: 'Резидент ОАЭ', national: 'Гражданин ОАЭ', nonres: 'Нерезидент' },
    price: 'Цена объекта',
    monthly: 'Примерный платёж в месяц',
    loan: 'Кредит',
    down: 'Первый взнос',
    cash: 'Нужно наличными',
    ltv: (n) => `${n}% финансирования`,
    cta: 'Письменные предложения 24 банков',
    note: `Пример при ${RATE}% на ${YEARS} лет, не оферта. Включает DLD 4%, регистрацию, трасти, оценку и 2% агенту.`,
    perMonth: '/мес',
  },
  zh: {
    label: '十秒了解您的按揭',
    eibor: '3个月 EIBOR',
    profiles: { expat: '阿联酋居民', national: '阿联酋公民', nonres: '非居民' },
    price: '房产价格',
    monthly: '预计月供',
    loan: '贷款额',
    down: '首付',
    cash: '交易所需现金',
    ltv: (n) => `贷款成数 ${n}%`,
    cta: '获取24家银行书面报价',
    note: `按 ${RATE}%、${YEARS} 年期示例计算，并非报价。所需现金含 DLD 4%、登记费、托管费、估值费及 2% 中介费。`,
    perMonth: '/月',
  },
  fr: {
    label: 'Votre prêt en dix secondes',
    eibor: 'EIBOR 3M',
    profiles: { expat: 'Résident EAU', national: 'Émirien', nonres: 'Non-résident' },
    price: 'Prix du bien',
    monthly: 'Mensualité estimée',
    loan: 'Prêt',
    down: 'Apport',
    cash: 'Fonds à prévoir',
    ltv: (n) => `${n}% financés`,
    cta: 'Offres écrites de 24 banques',
    note: `Illustration à ${RATE}% sur ${YEARS} ans, pas une offre. Inclut DLD 4%, enregistrement, trustee, expertise et 2% d’agence.`,
    perMonth: '/mois',
  },
  es: {
    label: 'Tu hipoteca en diez segundos',
    eibor: 'EIBOR 3M',
    profiles: { expat: 'Residente EAU', national: 'Emiratí', nonres: 'No residente' },
    price: 'Precio del inmueble',
    monthly: 'Cuota mensual estimada',
    loan: 'Préstamo',
    down: 'Entrada',
    cash: 'Efectivo al cierre',
    ltv: (n) => `${n}% financiado`,
    cta: 'Ofertas escritas de 24 bancos',
    note: `Ejemplo al ${RATE}% a ${YEARS} años, no es una oferta. Incluye DLD 4%, registro, trustee, tasación y 2% de agencia.`,
    perMonth: '/mes',
  },
};

const PANEL = ['emirates-nbd.svg', 'fab.svg', 'adcb.svg', 'dib.png', 'hsbc.svg'];

type Fixing = { date: string; threeMonth: number };

/** Live 3M EIBOR from the site's CBUAE proxy, starting from the dated snapshot so it is never blank. */
function useEibor() {
  const [state, setState] = useState<{ latest: Fixing; history: Fixing[]; live: boolean }>({
    latest: snapshot.latest,
    history: snapshot.history,
    live: false,
  });
  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/market/eibor', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.latest && typeof d.latest.threeMonth === 'number' && Array.isArray(d.history)) {
          setState({ latest: d.latest, history: d.history, live: d.status === 'current' });
        }
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  return state;
}

function Sparkline({ values }: { values: number[] }) {
  const pts = values.slice(-40);
  if (pts.length < 2) return null;
  const lo = Math.min(...pts);
  const hi = Math.max(...pts);
  const span = hi - lo || 1;
  const d = pts.map((v, i) => `${(i / (pts.length - 1)) * 64},${18 - ((v - lo) / span) * 16}`).join(' ');
  return (
    <svg className="hod-spark" viewBox="0 0 64 20" aria-hidden="true">
      <polyline points={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** Tweens a number on change so the payment feels alive without any looping animation. */
function useTween(value: number, reduce: boolean | null) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduce) {
      setShown(value);
      from.current = value;
      return;
    }
    const controls = animate(from.current, value, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        from.current = v;
        setShown(v);
      },
    });
    return () => controls.stop();
  }, [value, reduce]);
  return shown;
}

const compact = (n: number) => (n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1000)}k`);

/**
 * Home hero "offer desk": pick a residency profile and a price, see the CBUAE loan cap, an illustrative
 * monthly payment and itemised cash to close, next to the live CBUAE 3-month EIBOR fixing.
 */
export default function HeroOfferDesk({ locale }: { locale: LocaleCode }) {
  const c = COPY[locale];
  const { formatMoney } = useLocaleCurrency();
  const reduce = useReducedMotion();
  const eibor = useEibor();
  const [profile, setProfile] = useState<Profile>('expat');
  const [price, setPrice] = useState(2_500_000);

  const ltv = ltvFor(profile, price);
  const r = useMemo(() => {
    const cash = cashToClose({ price, downPct: 100 - ltv });
    return { ...cash, monthly: emi(cash.loan, RATE, YEARS) };
  }, [price, ltv]);
  const monthly = useTween(r.monthly, reduce);
  const pct = ((price - MIN) / (MAX - MIN)) * 100;
  const fixingDate = new Date(eibor.latest.date + 'T00:00:00Z').toLocaleDateString(locale === 'ar' ? 'ar-AE' : locale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

  return (
    <div className="hod">
      <div className="hod-head">
        <p className="hod-label">{c.label}</p>
        <Link href="/rates" className="hod-eibor" title={`CBUAE · ${eibor.latest.date}`}>
          <span className={`hod-dot ${eibor.live ? 'is-live' : ''}`} aria-hidden="true" />
          <span>{c.eibor}</span>
          <strong className="num">{eibor.latest.threeMonth.toFixed(2)}%</strong>
          <Sparkline values={eibor.history.map((h) => h.threeMonth)} />
          <span className="hod-eibor__date">{fixingDate}</span>
        </Link>
      </div>

      <div className="hod-seg" role="radiogroup" aria-label={c.price}>
        {(Object.keys(c.profiles) as Profile[]).map((p) => (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={profile === p}
            className={profile === p ? 'is-on' : ''}
            onClick={() => setProfile(p)}
          >
            {c.profiles[p]}
          </button>
        ))}
      </div>

      <div className="hod-price">
        <div className="hod-price__row">
          <label htmlFor="hod-range">{c.price}</label>
          <output htmlFor="hod-range" className="num">{formatMoney(price)}</output>
        </div>
        <input
          id="hod-range"
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          style={{ ['--p' as string]: `${pct}%` }}
          aria-valuetext={formatMoney(price)}
        />
        <div className="hod-chips">
          {PRESETS.map((v) => (
            <button key={v} type="button" className={price === v ? 'is-on' : ''} onClick={() => setPrice(v)}>
              <span className="num">{compact(v)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="hod-result" aria-live="polite">
        <div className="hod-result__top">
          <span>{c.monthly}</span>
          <span className="hod-ltv">{c.ltv(ltv)}</span>
        </div>
        <p className="hod-monthly num">
          {formatMoney(Math.round(monthly))}
          <small>{c.perMonth}</small>
        </p>
        <dl className="hod-facts">
          <div>
            <dt>{c.loan}</dt>
            <dd className="num">{formatMoney(r.loan)}</dd>
          </div>
          <div>
            <dt>{c.down}</dt>
            <dd className="num">{formatMoney(r.down)}</dd>
          </div>
          <div>
            <dt>{c.cash}</dt>
            <dd className="num">{formatMoney(r.total)}</dd>
          </div>
        </dl>
        <div className="hod-bar" aria-hidden="true">
          <span style={{ width: `${(r.down / r.total) * 100}%` }} />
        </div>
      </div>

      <Link href={`/get-started?price=${price}&residency=${RESIDENCY[profile]}&down=${100 - ltv}&years=${YEARS}&rate=${RATE}`} className="hod-cta">
        <span className="hod-logos" aria-hidden="true">
          {PANEL.map((f) => (
            <span key={f}>
              <img src={`/banks/${f}`} alt="" width={20} height={20} loading="lazy" />
            </span>
          ))}
        </span>
        <span className="hod-cta__text">{c.cta}</span>
        <ArrowUpRight size={17} strokeWidth={2.2} className="rtl:-scale-x-100" aria-hidden="true" />
      </Link>

      <p className="hod-note">{c.note}</p>
    </div>
  );
}
