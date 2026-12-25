'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  BadgeCheck,
  Banknote,
  Calculator as CalcIcon,
  FileSignature,
  Globe2,
  Home,
  KeyRound,
  PiggyBank,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { CALCS, type L } from '@/components/calc/registry';
import { fmt } from '@/components/calc/Calculator';
import { CALC_SET, CALC_VALUES, type CalcValues } from '@/components/calc/sync';
import { toolBy } from '@/data/tools';

const l = (en: string, ar: string): L => ({ en, ar });
const k = (n: number) => (n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(2)}M` : `${Math.round(n / 1000)}k`);

type Preview = { icon: LucideIcon; key: string; presets: number[]; chip: (v: number) => L };

/** One scenario switch per calculator: the input that most changes its answer. */
const PREVIEWS: Record<string, Preview> = {
  'mortgage-calculator': { icon: CalcIcon, key: 'price', presets: [1_500_000, 2_000_000, 3_500_000], chip: (v) => l(`AED ${k(v)}`, `${k(v)} درهم`) },
  'dbr-borrowing-power': { icon: Wallet, key: 'cards', presets: [0, 80_000, 150_000], chip: (v) => (v ? l(`${k(v)} card limits`, `حدود بطاقات ${k(v)}`) : l('No cards', 'بلا بطاقات')) },
  'fixed-to-revert-analyzer': { icon: TrendingUp, key: 'eibor', presets: [3.5, 4.2, 5], chip: (v) => l(`EIBOR ${v}%`, `إيبور ${v}%`) },
  'buyout-refinance-savings': { icon: RefreshCw, key: 'next', presets: [3.99, 4.25, 4.75], chip: (v) => l(`New ${v}%`, `جديد ${v}%`) },
  'handover-equity-release': { icon: KeyRound, key: 'val', presets: [2_000_000, 2_200_000, 2_500_000], chip: (v) => l(`Valued ${k(v)}`, `تقييم ${k(v)}`) },
  'golden-visa-mortgage-calculator': { icon: BadgeCheck, key: 'price', presets: [1_500_000, 2_000_000, 3_000_000], chip: (v) => l(`AED ${k(v)}`, `${k(v)} درهم`) },
  'non-resident-rental-coverage': { icon: Globe2, key: 'yield', presets: [5, 6.5, 8], chip: (v) => l(`${v}% yield`, `عائد ${v}%`) },
  'rent-vs-buy-dubai': { icon: Home, key: 'rent', presets: [90_000, 110_000, 150_000], chip: (v) => l(`Rent ${k(v)}`, `إيجار ${k(v)}`) },
  'overpayment-early-settlement': { icon: PiggyBank, key: 'lump', presets: [50_000, 100_000, 250_000], chip: (v) => l(`${k(v)} a year`, `${k(v)} سنوياً`) },
  'form-f-clause-generator': { icon: FileSignature, key: 'days', presets: [21, 28], chip: (v) => l(`${v}-day FOL`, `مهلة ${v} يوماً`) },
  'life-insurance-assignment-audit': { icon: ShieldCheck, key: 'ext', presets: [0.2, 0.3, 0.45], chip: (v) => l(`External ${v}%`, `خارجي ${v}%`) },
  'transfer-day-cheque-calculator': { icon: Banknote, key: 'payoff', presets: [0, 1_100_000, 1_600_000], chip: (v) => (v ? l(`Seller owes ${k(v)}`, `مديونية ${k(v)}`) : l('No seller loan', 'بلا رهن للبائع')) },
};

/**
 * Hero panel for a calculator page: the result of the calculator below it. It follows every change made there,
 * and its scenario buttons change the calculator too.
 */
export default function CalcPreviewCard({ slug, isAr = false }: { slug: string; isAr?: boolean }) {
  const def = CALCS[slug];
  const p = PREVIEWS[slug];
  const tool = toolBy(slug);
  const reduce = useReducedMotion();
  const lang = isAr ? 'ar' : 'en';
  const base = useMemo(() => Object.fromEntries(def.inputs.map((i) => [i.k, i.def])), [def]);
  const input = def.inputs.find((i) => i.k === p.key);
  const presets = p.presets.filter((v) => !input || (v >= input.min && v <= input.max));
  const [values, setValues] = useState<Record<string, number>>(base);
  const value = values[p.key];
  const out = useMemo(() => def.compute(values), [def, values]);
  useEffect(() => {
    const follow = (e: Event) => {
      const d = (e as CustomEvent<CalcValues>).detail;
      if (d.slug === slug) setValues(d.values);
    };
    window.addEventListener(CALC_VALUES, follow);
    return () => window.removeEventListener(CALC_VALUES, follow);
  }, [slug]);
  const pick = (v: number) => {
    setValues((s) => ({ ...s, [p.key]: v }));
    window.dispatchEvent(new CustomEvent(CALC_SET, { detail: { slug, k: p.key, value: v } }));
  };
  const rows = [...out.rows.filter((r) => r.strong), ...out.rows.filter((r) => !r.strong)].slice(0, 3);
  const Icon = p.icon;

  return (
    <div className="bih-card" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="bih-card__head">
        <span className="bih-badge">
          <Icon size={14} className="text-[#f3d27a]" aria-hidden="true" />
          <span>{tool ? (isAr ? tool.ar : tool.name) : ''}</span>
        </span>
        <span className="rounded-full bg-[#0e9e77]/25 px-2.5 py-0.5 text-[10px] font-bold text-[#1df0b6]">
          {isAr ? 'نتيجتك' : 'Your result'}
        </span>
      </div>

      <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/65">{out.hero.label[lang]}</p>
      <motion.p
        key={fmt(out.hero, lang)}
        initial={reduce ? false : { opacity: 0.4, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="num mt-1 font-display text-[28px] font-extrabold leading-none text-white"
      >
        <bdi>{fmt(out.hero, lang)}</bdi>
      </motion.p>

      <dl className="mt-3.5 space-y-1.5">
        {rows.map((r) => (
          <div key={r.label.en} className="flex items-center justify-between gap-3 rounded-[11px] border border-white/10 bg-white/[0.045] px-3 py-2">
            <dt className="truncate text-[11px] text-white/80">{r.label[lang]}</dt>
            <dd className={`num shrink-0 text-[11.5px] font-bold ${r.strong ? 'text-[#f3d27a]' : 'text-white'}`}>
              <bdi>{fmt(r, lang)}</bdi>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={input ? input.label[lang] : ''}>
          {presets.map((v) => (
            <button key={v} type="button" aria-pressed={v === value} onClick={() => pick(v)} className={`bih-tab ${v === value ? 'is-active' : ''}`}>
              {p.chip(v)[lang]}
            </button>
          ))}
        </div>
        <a href="#calculator" className="ms-auto inline-flex items-center gap-1 text-[11px] font-semibold text-[#f3d27a] hover:text-white">
          {isAr ? 'الحاسبة الكاملة' : 'Full calculator'}
          <ArrowDown size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export const hasCalcPreview = (slug: string) => Boolean(PREVIEWS[slug] && CALCS[slug]);
