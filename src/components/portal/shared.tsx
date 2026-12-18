'use client';

import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export const FIELD =
  'mt-1.5 w-full rounded-btn border border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none transition focus:border-teal focus:ring-[3px] focus:ring-teal/25 disabled:bg-[#f4f2ec]';
export const LABEL = 'block text-sm font-medium text-navy';

/** POST/GET JSON to one of the website's relay routes and return { ok, status, data }. Never throws. */
export async function callApi<T = Record<string, unknown>>(
  url: string,
  init: { method?: 'GET' | 'POST'; json?: unknown; form?: FormData } = {},
): Promise<{ ok: boolean; status: number; data: T & { error?: string } }> {
  try {
    const res = await fetch(url, {
      method: init.method ?? (init.json !== undefined || init.form ? 'POST' : 'GET'),
      headers: init.json !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: init.form ?? (init.json !== undefined ? JSON.stringify(init.json) : undefined),
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const data = (await res.json().catch(() => ({}))) as T & { error?: string };
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: 'No connection. Check your internet and try again.' } as T & { error?: string } };
  }
}

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'error' | 'success'; children: ReactNode }) {
  const Icon = tone === 'error' ? AlertCircle : tone === 'success' ? CheckCircle2 : Info;
  const cls =
    tone === 'error'
      ? 'border-[#f3c6c3] bg-[#fdf0ef] text-[#8a1c19]'
      : tone === 'success'
        ? 'border-[#c5e4da] bg-teal-50 text-teal-700'
        : 'border-line bg-[#fffefc] text-slate';
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm leading-relaxed ${cls}`}>
      <Icon size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

export const aed = (n: number) => `AED ${Math.round(n).toLocaleString('en-US')}`;

/** The client-facing journey. OS stage codes map onto these ten steps. */
export const JOURNEY = [
  { code: '01_ENQUIRY', label: 'Application received' },
  { code: '02_ELIGIBILITY', label: 'Eligibility review' },
  { code: '03_PICK_BANKS', label: 'Choosing banks' },
  { code: '04_COLLECT_PAPERS', label: 'Documents' },
  { code: '05_SUBMIT', label: 'Submitted to bank' },
  { code: '06_PRE_APPROVAL', label: 'Pre-approval' },
  { code: '07_VALUATION', label: 'Valuation' },
  { code: '08_FOL', label: 'Final offer' },
  { code: '09_DEVELOPER_NOC', label: 'Developer NOC' },
  { code: '10_DISBURSAL', label: 'Transfer & keys' },
] as const;

export function journeyIndex(stageCode: string): number {
  const i = JOURNEY.findIndex((s) => s.code === stageCode);
  if (i >= 0) return i;
  return stageCode.startsWith('11') || stageCode.startsWith('12') ? JOURNEY.length : 0;
}

export function JourneyTracker({ stageCode }: { stageCode: string }) {
  const current = journeyIndex(stageCode);
  const done = current >= JOURNEY.length;
  return (
    <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5" aria-label="Application progress">
      {JOURNEY.map((s, i) => {
        const state = done || i < current ? 'done' : i === current ? 'now' : 'next';
        return (
          <li
            key={s.code}
            aria-current={state === 'now' ? 'step' : undefined}
            className={`rounded-xl border px-3 py-2.5 text-[12.5px] leading-snug ${
              state === 'done'
                ? 'border-[#c5e4da] bg-teal-50 text-teal-700'
                : state === 'now'
                  ? 'border-teal bg-white font-semibold text-navy shadow-[0_8px_20px_-14px_rgba(14,105,84,0.6)]'
                  : 'border-line bg-[#fffefc] text-slate'
            }`}
          >
            <span className="num block text-[10.5px] font-semibold uppercase tracking-[0.1em] opacity-70">
              {state === 'done' ? 'Done' : state === 'now' ? 'Now' : `Step ${i + 1}`}
            </span>
            {s.label}
          </li>
        );
      })}
    </ol>
  );
}
