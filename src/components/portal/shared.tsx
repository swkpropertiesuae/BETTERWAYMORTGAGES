'use client';

import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export const FIELD =
  'mt-1.5 w-full rounded-btn border border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none transition focus:border-teal focus:ring-[3px] focus:ring-teal/25 disabled:bg-[#f4f2ec]';
export const LABEL = 'block text-sm font-medium text-navy';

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
