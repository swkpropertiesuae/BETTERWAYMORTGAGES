'use client';

import { useRef, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { SITE } from '@/data/site';
import { trackEvent } from '@/lib/analytics';
import { sendLeadToOs, type LeadResult } from '@/lib/lead-client';

export type CareerRole = readonly [title: string, desk: string, brief: string];

const OPEN_APPLICATION = 'Open application (other role)';
const EXPERIENCE = ['Under 2 years', '2–5 years', '5–10 years', '10+ years'];

/**
 * Careers page: role list + expression-of-interest form posting to Betterway OS (/api/os/leads)
 * with source "careers". Not counted as a paid-media lead conversion.
 */
export default function CareersInterest({ roles }: { roles: readonly CareerRole[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [f, setF] = useState({ name: '', phone: '', email: '', role: roles[0]?.[0] ?? OPEN_APPLICATION, experience: EXPERIENCE[1], linkedin: '', message: '', website: '' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<LeadResult | null>(null);

  const field = 'mt-1.5 w-full rounded-btn border border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none focus:border-teal';
  const topic = `Careers application — ${f.role}`;
  const emailBody = [`Name: ${f.name}`, `Phone: ${f.phone}`, `Email: ${f.email}`, `Role: ${f.role}`, `Experience: ${f.experience}`, f.linkedin && `LinkedIn: ${f.linkedin}`, f.message && `\n${f.message}`]
    .filter(Boolean)
    .join('\n');
  const mailHref = (ref?: string) =>
    `mailto:${SITE.infoEmail}?subject=${encodeURIComponent(ref ? `${topic} (${ref})` : topic)}&body=${encodeURIComponent(emailBody)}`;

  const choose = (role: string) => {
    setF((prev) => ({ ...prev, role }));
    setDone(null);
    trackEvent('careers_role_select', { role });
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 450);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div className="divide-y divide-line bw-surface">
        {roles.map(([t, d, b]) => (
          <div key={t} className="flex flex-wrap items-center justify-between gap-4 p-6">
            <div className="max-w-xl">
              <p className="font-display text-lg font-semibold text-navy">{t}</p>
              <p className="text-sm text-teal">{d}</p>
              <p className="mt-2 text-sm text-slate">{b}</p>
            </div>
            <button type="button" className="btn btn-ghost cursor-pointer" aria-pressed={f.role === t} onClick={() => choose(t)}>
              Express interest
            </button>
          </div>
        ))}
      </div>

      {done ? (
        <div className="card space-y-4 lg:sticky lg:top-28" role="status">
          <div className="flex items-center gap-2.5">
            {done.syncedToOs ? <CheckCircle2 size={22} className="shrink-0 text-teal" /> : <AlertCircle size={22} className="shrink-0 text-warn" />}
            <div>
              <p className="text-base font-semibold text-navy">{done.syncedToOs ? 'Application received' : 'Application saved — please also email it'}</p>
              <p className="num text-xs text-slate">Reference: {done.referenceCode}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate">
            {done.syncedToOs
              ? 'Thank you. Our team reviews every expression of interest and will contact you if a suitable role is available. Please keep your CV ready to share when we reply.'
              : 'We could not confirm the handoff to our system just now. Please send it by email so it reaches the team.'}
          </p>
          <div className="flex flex-wrap gap-3">
            {!done.syncedToOs && (
              <a href={mailHref(done.referenceCode)} className="btn btn-primary">
                <Mail size={15} /> Send via email
              </a>
            )}
            <button type="button" className="text-xs text-slate underline hover:text-navy cursor-pointer" onClick={() => setDone(null)}>
              Apply for another role
            </button>
          </div>
        </div>
      ) : (
        <form
          ref={formRef}
          id="apply"
          className="card grid scroll-mt-28 gap-4 lg:sticky lg:top-28"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            try {
              const res = await sendLeadToOs(
                {
                  name: f.name.trim(),
                  phone: f.phone.trim(),
                  email: f.email.trim(),
                  topic,
                  goal: 'Careers application',
                  source: 'careers',
                  website: f.website,
                  notes: [`Role: ${f.role}`, `Experience: ${f.experience}`, f.linkedin && `LinkedIn: ${f.linkedin.trim()}`, f.message && `Message: ${f.message.trim()}`]
                    .filter(Boolean)
                    .join('\n'),
                },
                'careers-interest',
                { conversion: false },
              );
              trackEvent('careers_interest_submit', { role: f.role, synced_to_os: res.syncedToOs });
              setDone(res);
            } finally {
              setBusy(false);
            }
          }}
        >
          <div>
            <p className="font-display text-lg font-semibold text-navy">Express your interest</p>
            <p className="mt-1 text-sm text-slate">Goes straight to our hiring team. We reply if a suitable role is open.</p>
          </div>
          <label className="text-sm font-medium text-navy">
            Role
            <select className={field} value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}>
              {[...roles.map((r) => r[0]), OPEN_APPLICATION].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-navy">
            Full name
            <input ref={nameRef} required minLength={2} autoComplete="name" className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-navy">
              Mobile number
              <input required type="tel" inputMode="tel" autoComplete="tel" pattern="[+\d][\d\s\-()]{6,26}" className={field} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
            </label>
            <label className="text-sm font-medium text-navy">
              Email
              <input required type="email" autoComplete="email" className={field} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-navy">
              UAE mortgage / banking experience
              <select className={field} value={f.experience} onChange={(e) => setF({ ...f, experience: e.target.value })}>
                {EXPERIENCE.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-navy">
              LinkedIn profile <span className="font-normal text-slate">(optional)</span>
              <input type="url" inputMode="url" placeholder="https://linkedin.com/in/…" className={field} value={f.linkedin} onChange={(e) => setF({ ...f, linkedin: e.target.value })} />
            </label>
          </div>
          <label className="text-sm font-medium text-navy">
            Why Betterway? <span className="font-normal text-slate">(optional)</span>
            <textarea rows={4} maxLength={700} className={field} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          </label>
          {/* Honeypot: hidden from people, filled by bots; the API silently discards those submissions. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
          <button type="submit" disabled={busy} className="btn btn-primary cursor-pointer">
            {busy ? 'Sending…' : 'Send expression of interest'} <ArrowRight size={15} />
          </button>
          <p className="text-xs text-slate">
            Your details are used only for recruitment under UAE PDPL. Prefer email?{' '}
            <a className="text-teal underline" href={mailHref()}>
              {SITE.infoEmail}
            </a>
          </p>
        </form>
      )}
    </div>
  );
}
