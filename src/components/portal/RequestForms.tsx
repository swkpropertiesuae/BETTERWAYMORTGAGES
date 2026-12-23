'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { HUB } from '@/data/hub-links';
import { sendLeadToOs } from '@/lib/lead-client';
import { FIELD, LABEL, Notice } from './shared';

type Lang = 'en' | 'ar';
const T = {
  en: {
    title: (bank?: string) => (bank ? `Get ${bank}'s rate for your profile` : 'Get your personal rates in writing'),
    intro:
      'We do not publish rates: each bank prices you on your salary, residency, loan size and property, so a public "from" rate is rarely the rate you get. Tell us about you and your advisor sends you real rates in writing.',
    name: 'Full name',
    phone: 'Mobile',
    email: 'Email',
    price: 'Property price (AED)',
    income: 'Monthly income (AED)',
    residency: 'Residency',
    res: [
      ['Expat resident', 'UAE resident (expat)'],
      ['UAE National', 'UAE national'],
      ['Non-resident', 'Living outside the UAE'],
    ],
    consent: 'Betterway may contact me about my rates by phone, WhatsApp or email.',
    send: 'Send me my rates',
    sending: 'Sending…',
    privacy: 'Your rates are sent only to you. Free, no credit check.',
    doneTitle: 'Request received',
    done: (ref: string) => `Reference ${ref}. An advisor will send you written rates, usually within one working day.`,
    apply: 'Ready to go ahead? Apply online',
    error: 'Please enter your name and a valid mobile number.',
    fail: 'We could not send your request. Please call us or try again.',
  },
  ar: {
    title: (bank?: string) => (bank ? `احصل على سعر ${bank} الخاص بك` : 'احصل على أسعارك الخاصة كتابياً'),
    intro:
      'لا ننشر الأسعار: كل بنك يحدد سعرك حسب راتبك وإقامتك وحجم التمويل والعقار، لذلك نادراً ما يكون السعر المعلن هو سعرك. أخبرنا عنك وسيرسل لك مستشارك أسعاراً حقيقية كتابياً.',
    name: 'الاسم الكامل',
    phone: 'رقم الجوال',
    email: 'البريد الإلكتروني',
    price: 'سعر العقار (درهم)',
    income: 'الدخل الشهري (درهم)',
    residency: 'الإقامة',
    res: [
      ['Expat resident', 'مقيم في الإمارات'],
      ['UAE National', 'مواطن إماراتي'],
      ['Non-resident', 'مقيم خارج الإمارات'],
    ],
    consent: 'أوافق على أن تتواصل معي بيترواي بخصوص الأسعار عبر الهاتف أو واتساب أو البريد.',
    send: 'أرسلوا لي أسعاري',
    sending: 'جارٍ الإرسال…',
    privacy: 'تُرسل أسعارك إليك فقط. مجاناً وبدون استعلام ائتماني.',
    doneTitle: 'تم استلام طلبك',
    done: (ref: string) => `المرجع ${ref}. سيرسل لك المستشار الأسعار كتابياً، عادةً خلال يوم عمل واحد.`,
    apply: 'جاهز للمتابعة؟ قدّم طلبك',
    error: 'يرجى إدخال الاسم ورقم جوال صحيح.',
    fail: 'تعذّر إرسال الطلب. يرجى الاتصال بنا أو المحاولة مجدداً.',
  },
} as const;

/** Private rate request: replaces published rate tables. The lead lands in Betterway OS tagged with the bank asked about. */
export function RateRequestCard({ bank, lang = 'en', id = 'rate-request' }: { bank?: string; lang?: Lang; id?: string }) {
  const t = T[lang];
  const [f, setF] = useState({ name: '', phone: '', email: '', price: '', income: '', residency: 'Expat resident' });
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ref, setRef] = useState<string | null>(null);

  if (ref) {
    return (
      <div id={id} className="card space-y-3" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <p className="flex items-center gap-2 font-semibold text-navy">
          <CheckCircle2 size={20} className="text-teal" aria-hidden="true" /> {t.doneTitle}
        </p>
        <p className="text-sm text-slate">{t.done(ref)}</p>
        <Link href={HUB.clientApply} className="btn btn-ghost">
          {t.apply}
        </Link>
      </div>
    );
  }

  return (
    <form
      id={id}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="card grid gap-4 scroll-mt-28"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        if (f.name.trim().length < 2 || !/^[+\d][\d\s\-()]{6,26}$/.test(f.phone)) return setError(t.error);
        if (!consent) return setError(t.consent);
        setBusy(true);
        const res = await sendLeadToOs(
          {
            name: f.name,
            phone: f.phone,
            email: f.email,
            residency: f.residency,
            price: Number(f.price.replace(/[^0-9]/g, '')) || undefined,
            income: Number(f.income.replace(/[^0-9]/g, '')) || undefined,
            topic: `Personal rate request${bank ? ` — ${bank}` : ' — all banks'}`,
            notes: `Client asked for written rates${bank ? ` from ${bank} and the best alternatives` : ' across the panel'}. Do not quote publicly.`,
          },
          'rate-request',
        );
        setBusy(false);
        if (res.ok) setRef(res.referenceCode);
        else setError(t.fail);
      }}
    >
      <div>
        <h2 className="h3">{t.title(bank)}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate">{t.intro}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          {t.name}
          <input className={FIELD} autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        </label>
        <label className={LABEL}>
          {t.phone}
          <input className={FIELD} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className={LABEL}>
          {t.price}
          <input className={FIELD} inputMode="numeric" dir="ltr" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} />
        </label>
        <label className={LABEL}>
          {t.income}
          <input className={FIELD} inputMode="numeric" dir="ltr" value={f.income} onChange={(e) => setF({ ...f, income: e.target.value })} />
        </label>
        <label className={LABEL}>
          {t.residency}
          <select className={FIELD} value={f.residency} onChange={(e) => setF({ ...f, residency: e.target.value })}>
            {t.res.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className={LABEL}>
        {t.email}
        <input className={FIELD} type="email" autoComplete="email" dir="ltr" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      </label>
      <label className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
        <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        {t.consent}
      </label>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          <Send size={15} className="rtl:-scale-x-100" /> {busy ? t.sending : t.send}
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs text-slate">
          <Lock size={13} aria-hidden="true" /> {t.privacy}
        </span>
      </div>
    </form>
  );
}

export type ServiceKey = 'home-insurance' | 'life-insurance' | 'conveyancing' | 'valuation';

export const SERVICE_NAMES: Record<ServiceKey, string> = {
  'home-insurance': 'Home insurance',
  'life-insurance': 'Mortgage life insurance',
  conveyancing: 'Conveyancing & transfer management',
  valuation: 'Property valuation booking',
};

/** Booking request for an add-on service. Lands in Betterway OS as a lead tagged with the service. */
export function ServiceBookingForm({ service, onDone }: { service: ServiceKey; onDone?: () => void }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', price: '', community: '', slot: '', note: '' });
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ref, setRef] = useState<string | null>(null);
  const name = SERVICE_NAMES[service];

  if (ref) {
    return (
      <Notice tone="success">
        <strong>{name} booked.</strong> Reference {ref}. We will call you to confirm{service === 'valuation' ? ' the inspection time' : ' and send a quote before you commit'}.
        {onDone && (
          <button type="button" className="ms-2 underline" onClick={onDone}>
            Close
          </button>
        )}
      </Notice>
    );
  }

  return (
    <form
      className="grid gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        if (f.name.trim().length < 2 || !/^[+\d][\d\s\-()]{6,26}$/.test(f.phone)) return setError('Please enter your name and a valid mobile number.');
        if (!consent) return setError('Please agree that we may contact you about this booking.');
        setBusy(true);
        const res = await sendLeadToOs(
          {
            name: f.name,
            phone: f.phone,
            email: f.email,
            price: Number(f.price.replace(/[^0-9]/g, '')) || undefined,
            community: f.community,
            slot: f.slot,
            topic: `Service booking: ${name}`,
            notes: [`Service: ${name}`, f.note].filter(Boolean).join('\n'),
          },
          'service-booking',
        );
        setBusy(false);
        if (res.ok) setRef(res.referenceCode);
        else setError('We could not send your booking. Please call us or try again.');
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={LABEL}>
          Full name
          <input className={FIELD} autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        </label>
        <label className={LABEL}>
          Mobile
          <input className={FIELD} type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={LABEL}>
          Email
          <input className={FIELD} type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        </label>
        <label className={LABEL}>
          Property value (AED)
          <input className={FIELD} inputMode="numeric" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={LABEL}>
          Community or building
          <input className={FIELD} value={f.community} onChange={(e) => setF({ ...f, community: e.target.value })} />
        </label>
        <label className={LABEL}>
          {service === 'valuation' || service === 'conveyancing' ? 'Preferred date' : 'Best time to call'}
          <input
            className={FIELD}
            type={service === 'valuation' || service === 'conveyancing' ? 'date' : 'text'}
            placeholder={service === 'valuation' || service === 'conveyancing' ? undefined : 'e.g. weekday mornings'}
            value={f.slot}
            onChange={(e) => setF({ ...f, slot: e.target.value })}
          />
        </label>
      </div>
      <label className={LABEL}>
        Anything we should know? (optional)
        <textarea rows={2} maxLength={800} className={FIELD} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </label>
      <label className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
        <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        Betterway may contact me about this booking and share my details with the provider that carries it out.
      </label>
      {error && <Notice tone="error">{error}</Notice>}
      <button type="submit" className="btn btn-primary justify-self-start" disabled={busy}>
        {busy ? 'Sending…' : `Book ${name.toLowerCase()}`}
      </button>
    </form>
  );
}
