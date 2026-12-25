'use client';
import { useEffect, useMemo, useState } from 'react';
import { CALC_SET, CALC_VALUES, type CalcSet } from './sync';
import Link from 'next/link';
import { ArrowRight, Copy, Check } from 'lucide-react';
import { CALCS, type Row, type Chart, type Step } from './registry';

type Lang = 'en' | 'ar';
const arMonths = (n: number) => (n === 1 ? 'شهر' : n === 2 ? 'شهران' : n <= 10 ? 'أشهر' : 'شهراً');
const aed = (n: number, lang: Lang) => (lang === 'ar' ? `${Math.round(n).toLocaleString('en-US')} درهم` : `AED ${Math.round(n).toLocaleString('en-US')}`);

export function fmt(r: Row, lang: Lang = 'en') {
  const mo = lang === 'ar' ? ' شهرياً' : '/mo', yrs = lang === 'ar' ? ' سنة' : ' yrs';
  if (typeof r.v === 'string') return r.v;
  if (typeof r.v === 'object') return r.v[lang];
  switch (r.f) {
    case 'pct': return `${r.v.toFixed(2)}%`;
    case 'mo': return `${aed(r.v, lang)}${mo}`;
    case 'yrs': return `${r.v.toFixed(1)}${yrs}`;
    case 'raw': return String(r.v);
    default: return aed(r.v, lang);
  }
}

/** Short label for a one-tap preset: 2.5M, 750k, 25%, 20 yrs. */
const presetText = (n: number, unit: string | undefined, lang: Lang) =>
  unit === 'AED'
    ? n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(2)}M` : `${Math.round(n / 1000)}k`
    : unit === '%' ? `${n}%` : unit === 'yrs' ? `${n} ${lang === 'ar' ? 'سنة' : 'yrs'}` : String(n);

const unitText = (unit: string | undefined, n: number, lang: Lang) =>
  unit === '%' ? '%' : unit === 'yrs' ? (lang === 'ar' ? 'سنة' : 'yrs') : unit === 'mo' ? (lang === 'ar' ? arMonths(n) : n === 1 ? 'month' : 'months') : unit === 'AED' ? (lang === 'ar' ? 'درهم' : 'AED') : '';

/** Exact-value entry beside each slider: shows grouped digits, accepts typing, clamps and snaps on commit. */
function NumField({ id, value, min, max, step, unit, lang, label, onCommit }: { id: string; value: number; min: number; max: number; step: number; unit?: string; lang: Lang; label: string; onCommit: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? (unit === 'AED' ? Math.round(value).toLocaleString('en-US') : String(value));
  const commit = () => {
    if (draft === null) return;
    const n = Number(draft.replace(/[^0-9.]/g, ''));
    setDraft(null);
    if (!Number.isFinite(n) || draft.trim() === '') return;
    const snapped = Math.round((Math.min(max, Math.max(min, n)) - min) / step) * step + min;
    onCommit(Number(snapped.toFixed(4)));
  };
  const u = unitText(unit, value, lang);
  return (
    <span className="calc-num" dir="ltr">
      {unit === 'AED' && <span className="calc-num__unit">{u}</span>}
      <input
        id={id}
        inputMode="decimal"
        aria-label={label}
        value={shown}
        onFocus={(e) => { setDraft(String(value)); requestAnimationFrame(() => e.target.select()); }}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); if (e.key === 'Escape') { setDraft(null); (e.target as HTMLInputElement).blur(); } }}
        className="num"
        style={{ width: `${Math.max(3, shown.length + 1)}ch` }}
      />
      {unit !== 'AED' && u && <span className="calc-num__unit">{u}</span>}
    </span>
  );
}

export default function Calculator({ slug, lang = 'en', compact = false, initial }: { slug: string; lang?: Lang; compact?: boolean; initial?: Record<string, number> }) {
  const def = CALCS[slug];
  const [v, setV] = useState<Record<string, number>>(() => ({ ...Object.fromEntries(def.inputs.map((i) => [i.k, i.def])), ...initial }));
  const out = useMemo(() => def.compute(v), [def, v]);
  const [copied, setCopied] = useState(false);
  const [partnerRef, setPartnerRef] = useState<string | null>(null);
  const maxBar = out.bars ? Math.max(...out.bars.map((b) => Math.abs(b.v))) || 1 : 1;
  const inputs = compact ? def.inputs.slice(0, 4) : def.inputs;

  useEffect(() => {
    try {
      const ref = new URLSearchParams(window.location.search).get('ref');
      if (ref) {
        const clean = ref.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
        if (clean) {
          sessionStorage.setItem('bw_partner_ref', clean);
          setPartnerRef(clean);
        }
      }
    } catch {
      /* ignore */
    }
  }, []);

  // The panel beside the page heading shows this same result: it hears every change here and can set one value.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(CALC_VALUES, { detail: { slug, values: v } }));
  }, [slug, v]);
  useEffect(() => {
    const set = (e: Event) => {
      const d = (e as CustomEvent<CalcSet>).detail;
      if (d.slug === slug) setV((s) => ({ ...s, [d.k]: d.value }));
    };
    window.addEventListener(CALC_SET, set);
    return () => window.removeEventListener(CALC_SET, set);
  }, [slug]);

  return (
    <div className="calc grid gap-6 lg:grid-cols-[1.1fr_1fr]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="space-y-5">
        {/* Phones only: the headline result stays in view while the inputs below scroll (the card is announced). */}
        <div className="calc-peek" aria-hidden="true">
          <span>{out.hero.label[lang]}</span>
          <strong className="num">{fmt(out.hero, lang)}</strong>
        </div>
        {inputs.map((i) => (
          <div key={i.k}>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <label htmlFor={`${slug}-${i.k}`} className="text-sm font-medium text-ink">{i.label[lang]}</label>
              {!i.options && (
                <NumField id={`${slug}-${i.k}-n`} value={v[i.k]} min={i.min!} max={i.max!} step={i.step!} unit={i.unit} lang={lang}
                  label={`${i.label[lang]} (${lang === 'ar' ? 'أدخل القيمة' : 'type a value'})`}
                  onCommit={(n) => setV((s) => ({ ...s, [i.k]: n }))} />
              )}
            </div>
            {i.options ? (
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={i.label[lang]}>
                {i.options.map((o) => (
                  <button key={o.v} type="button" role="radio" aria-checked={v[i.k] === o.v}
                    onClick={() => setV((s) => ({ ...s, [i.k]: o.v }))}
                    className={`chip ${v[i.k] === o.v ? 'chip-on' : ''}`}>{o.label[lang]}</button>
                ))}
              </div>
            ) : (
              <input id={`${slug}-${i.k}`} type="range" min={i.min} max={i.max} step={i.step} value={v[i.k]}
                onChange={(e) => setV((s) => ({ ...s, [i.k]: Number(e.target.value) }))} className="range w-full"
                style={{ '--p': `${((v[i.k] - i.min!) / (i.max! - i.min! || 1)) * 100}%` } as React.CSSProperties} />
            )}
            {!i.options && i.presets && (
              <div className="calc-presets" role="group" aria-label={`${i.label[lang]}: ${lang === 'ar' ? 'قيم سريعة' : 'quick values'}`}>
                {i.presets.map((n) => (
                  <button key={n} type="button" aria-pressed={v[i.k] === n} onClick={() => setV((s) => ({ ...s, [i.k]: n }))}
                    className={`chip num ${v[i.k] === n ? 'chip-on' : ''}`} dir={lang === 'ar' && i.unit === 'yrs' ? 'rtl' : 'ltr'}>{presetText(n, i.unit, lang)}</button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-card bg-navy p-6 text-white" aria-live="polite">
        <p className="text-sm text-white/70">{out.hero.label[lang]}</p>
        <p className="num mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{fmt(out.hero, lang)}</p>
        <dl className="mt-5 divide-y divide-white/10 text-sm">
          {out.rows.map((r) => (
            <div key={r.label.en} className="flex items-baseline justify-between gap-4 py-2">
              <dt className={r.strong ? 'font-semibold' : 'text-white/75'}>{r.label[lang]}</dt>
              <dd className={`num text-end ${r.strong ? 'font-semibold text-mint' : ''}`}>{fmt(r, lang)}</dd>
            </div>
          ))}
        </dl>
        {out.bars && (
          <div className="mt-4 space-y-1.5" aria-hidden="true">
            {out.bars.map((b) => (
              <div key={b.label.en} className="flex items-center gap-2 text-xs">
                <span className="w-16 shrink-0 text-white/70">{b.label[lang]}</span>
                <span className={`h-2 rounded-full ${b.hl ? 'bg-mint' : 'bg-white/30'}`} style={{ width: `${(Math.abs(b.v) / maxBar) * 100}%` }} />
              </div>
            ))}
          </div>
        )}
        {out.note && <p className="mt-4 text-xs text-white/60">{out.note[lang]}</p>}
        {!compact && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <Link href="/get-started" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-navy transition hover:bg-brass-200">
              {lang === 'ar' ? 'اطلب عروضك المكتوبة' : 'Get written offers from 24 banks'}
              <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
            </Link>
            <span className="text-xs text-white/60">{lang === 'ar' ? 'مجاناً · دون استعلام ائتماني' : 'Free · no credit check'}</span>
          </div>
        )}
        {partnerRef && (
          <p className="mt-3 rounded-xl border border-brass/35 bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] text-brass-200">
            {lang === 'ar' ? 'مرجع الشريك:' : 'Partner reference:'} {partnerRef}
          </p>
        )}
      </div>

      {out.chart && (
        <div className="lg:col-span-2">
          <PaymentChart chart={out.chart} lang={lang} />
        </div>
      )}

      {out.timeline && (
        <div className="lg:col-span-2">
          <Timeline steps={out.timeline} lang={lang} />
        </div>
      )}

      {out.text && (
        <div className="lg:col-span-2">
          <div className="relative bw-surface">
            <button type="button" className="btn btn-ghost absolute end-3 top-3 !px-3 !py-1.5 text-xs"
              onClick={() => { navigator.clipboard?.writeText(out.text!); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy clauses'}
            </button>
            <pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap p-6 pt-14 font-sans text-[13.5px] leading-relaxed text-ink" dir="ltr">{out.text}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

const TONE = { gold: '#a8812a', mint: '#1d3b5c' } as const;
const kAed = (n: number) => (n >= 10_000 ? `${Math.round(n / 1000)}k` : `${(n / 1000).toFixed(1)}k`);

/** Year-by-year monthly payment as step lines; the vertical jump marks each offer's revert year. */
function PaymentChart({ chart, lang }: { chart: Chart; lang: Lang }) {
  const W = 960, H = 260, L = 44, R = 12, T = 14, B = 30;
  const n = Math.max(...chart.series.map((s) => s.points.length));
  const all = chart.series.flatMap((s) => s.points);
  const span = Math.max(...all) - Math.min(...all) || Math.max(...all) * 0.1 || 1;
  const lo = Math.max(0, Math.min(...all) - span * 0.35), hi = Math.max(...all) + span * 0.35;
  const x = (i: number) => L + (i / n) * (W - L - R);
  const y = (val: number) => T + (1 - (val - lo) / (hi - lo)) * (H - T - B);
  const ticks = [0, 1, 2, 3].map((k) => lo + ((hi - lo) * k) / 3);
  const path = (pts: number[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p)} H${x(i + 1)}`).join(' ');

  return (
    <figure className="bw-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <figcaption className="text-sm font-semibold text-ink">{chart.title[lang]}</figcaption>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink/70">
          {chart.series.map((s) => (
            <li key={s.label.en} className="flex items-center gap-2">
              <span className="h-[3px] w-5 rounded-full" style={{ background: TONE[s.tone] }} />
              <span className="font-medium text-ink">{s.label[lang]}</span>
              {s.switchAt && s.switchAt < n && (
                <span>{lang === 'ar' ? `يتحول للمتغير بعد السنة ${s.switchAt}` : `reverts after year ${s.switchAt}`}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label={chart.title[lang]}>
        {ticks.map((tv) => (
          <g key={tv}>
            <line x1={L} x2={W - R} y1={y(tv)} y2={y(tv)} stroke="#0b1b33" strokeOpacity={0.08} />
            <text x={L - 8} y={y(tv) + 4} textAnchor="end" fontSize="12" fill="#0b1b33" fillOpacity={0.55}>{kAed(tv)}</text>
          </g>
        ))}
        {Array.from({ length: n }, (_, i) => (
          <text key={i} x={(x(i) + x(i + 1)) / 2} y={H - 12} textAnchor="middle" fontSize="12" fill="#0b1b33" fillOpacity={0.55}>
            {lang === 'ar' ? i + 1 : `Y${i + 1}`}
          </text>
        ))}
        {chart.series.map((s) => (
          <g key={s.label.en}>
            <path d={path(s.points)} fill="none" stroke={TONE[s.tone]} strokeWidth={2.25} strokeLinejoin="round" />
            {s.switchAt && s.switchAt < s.points.length && (
              <circle cx={x(s.switchAt)} cy={y(s.points[s.switchAt])} r={4} fill="#fff" stroke={TONE[s.tone]} strokeWidth={2} />
            )}
          </g>
        ))}
      </svg>
      <p className="mt-1 text-[11px] text-ink/55">{chart.yLabel[lang]}</p>
    </figure>
  );
}

function Timeline({ steps, lang }: { steps: Step[]; lang: Lang }) {
  return (
    <div className="bw-surface p-5 sm:p-6">
      <p className="text-sm font-semibold text-ink">{lang === 'ar' ? 'الجدول الزمني حتى التسليم' : 'Your timeline to handover'}</p>
      <ol className="mt-5">
        {steps.map((st, i) => (
          <li key={st.label.en} className="relative flex gap-4 pb-5 last:pb-0">
            {i < steps.length - 1 && <span className="absolute start-[7px] top-5 bottom-0 w-px bg-ink/10" aria-hidden="true" />}
            <span
              className={`relative mt-1 h-[15px] w-[15px] shrink-0 rounded-full border-2 ${
                st.tone === 'due' ? 'border-brass bg-brass' : st.tone === 'now' ? 'border-[#1d3b5c] bg-[#1d3b5c]' : 'border-ink/25 bg-white'
              }`}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-sm font-semibold text-ink">{st.label[lang]}</p>
                <p className={`num text-xs font-semibold ${st.tone === 'now' ? 'text-[#1d3b5c]' : 'text-navy'}`}>{st.when[lang]}</p>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/70">{st.detail[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
