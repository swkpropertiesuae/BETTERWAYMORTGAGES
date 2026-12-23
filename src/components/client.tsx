'use client';
// Interactive conversion widgets used by server pages, interconnected with Betterway OS.
import { useEffect, useState, type ReactNode } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, CalendarClock, CheckCircle2, Mail } from 'lucide-react';
import { waLink, SITE } from '@/data/site';
import { HUB } from '@/data/hub-links';
import { submitWebsiteLeadToOs } from '@/lib/lead-client';

type GstSlot = { label: string; iso: string };

/** Compute upcoming working-hour slots strictly in Asia/Dubai (GST, UTC+4) on the client to prevent SSR hydration drift. */
function computeUpcomingGstSlots(): GstSlot[] {
  const out: GstSlot[] = [];
  const nowMs = Date.now();
  const gstOffsetMs = 4 * 60 * 60 * 1000;
  const cursor = new Date(nowMs + gstOffsetMs);
  cursor.setUTCMinutes(cursor.getUTCMinutes() < 30 ? 30 : 60, 0, 0);

  const todayKey = new Date(nowMs + gstOffsetMs).toISOString().slice(0, 10);
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  while (out.length < 6) {
    cursor.setUTCMinutes(cursor.getUTCMinutes() + 30);
    const h = cursor.getUTCHours();
    const dow = cursor.getUTCDay();
    if (dow === 0 || h < 9 || h >= 19) {
      if (h >= 19 || dow === 0) cursor.setUTCDate(cursor.getUTCDate() + 1);
      cursor.setUTCHours(8, 30, 0, 0);
      continue;
    }
    const dayKey = cursor.toISOString().slice(0, 10);
    const dayLabel = dayKey === todayKey ? 'Today' : weekdays[dow];
    const hour12 = h % 12 || 12;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const min = String(cursor.getUTCMinutes()).padStart(2, '0');
    const trueUtcIso = new Date(cursor.getTime() - gstOffsetMs).toISOString();
    out.push({ label: `${dayLabel} ${hour12}:${min} ${ampm}`, iso: trueUtcIso });
  }
  return out;
}

/** Live consultation slot picker: computes Asia/Dubai working-hour slots client-side and submits directly to Betterway OS (/api/os/leads). */
export function SlotPicker() {
  const [slots, setSlots] = useState<GstSlot[]>([]);
  const [pick, setPick] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState<{ syncedToOs: boolean; referenceCode: string; slot: string } | null>(null);

  useEffect(() => {
    const computed = computeUpcomingGstSlots();
    setSlots(computed);
    if (computed[0]) setPick(computed[0].label);
  }, []);

  const inputCls =
    'mt-1 w-full rounded-btn border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-teal';

  if (booked) {
    const mailHref = waLink(`Hi Betterway, consultation request (${booked.referenceCode}) for ${booked.slot}. Name: ${name}, Phone: ${phone}.`);
    return (
      <div className="card space-y-4">
        <div className="flex items-start gap-2.5">
          {booked.syncedToOs ? (
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-teal" />
          ) : (
            <AlertCircle size={20} className="mt-0.5 shrink-0 text-warn" />
          )}
          <div>
            <p className="font-semibold text-navy">
              {booked.syncedToOs ? 'Consultation slot queued in Betterway OS' : 'Slot reference prepared — confirm via email'}
            </p>
            <p className="num text-xs text-slate">
              {booked.slot} GST · Ref: {booked.referenceCode}
            </p>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-slate">
          {booked.syncedToOs
            ? 'A high-priority callback task has been created for our Dubai advisory desk.'
            : 'Our live OS intake could not be reached right now. Tap below to send your preferred slot directly to our desk.'}
        </p>
        <div className="flex flex-wrap gap-2">
          <a href={mailHref} rel="noopener" className="btn btn-primary !min-h-10 !py-2 text-xs">
            <Mail size={14} /> {booked.syncedToOs ? 'Send email copy' : 'Send slot via email'}
          </a>
          <button
            type="button"
            onClick={() => setBooked(null)}
            className="btn btn-ghost !min-h-10 !py-2 text-xs cursor-pointer"
          >
            Choose another time
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="card"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!name.trim() || !phone.trim()) return;
        setBusy(true);
        try {
          const chosen = pick ?? 'Next available GST slot';
          const res = await submitWebsiteLeadToOs({
            name,
            phone,
            topic: 'Consultation Slot Booking',
            preferredSlot: chosen,
            sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/contact',
          }, 'consultation-slot');
          setBooked({ syncedToOs: res.syncedToOs, referenceCode: res.referenceCode, slot: chosen });
        } finally {
          setBusy(false);
        }
      }}
    >
      <p className="flex items-center gap-2 font-semibold text-navy">
        <CalendarClock size={18} className="text-teal" /> Request a consultation (GST)
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {slots.length === 0
          ? Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="h-9 animate-pulse rounded-full bg-mist" aria-hidden="true" />
            ))
          : slots.map((s) => (
              <button
                key={s.iso}
                type="button"
                aria-pressed={pick === s.label}
                className={`chip cursor-pointer ${pick === s.label ? 'chip-on' : ''}`}
                onClick={() => setPick(s.label)}
              >
                {s.label}
              </button>
            ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-medium text-navy">
          Your name
          <input required autoComplete="name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
        </label>
        <label className="text-xs font-medium text-navy">
          Mobile number
          <input required type="tel" autoComplete="tel" className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+971 50 ..." />
        </label>
      </div>
      <p className="mt-3 text-xs text-slate">Choose a preferred GST time. An advisor confirms availability directly.</p>
      <button type="submit" disabled={busy} className="btn btn-primary mt-4 w-full cursor-pointer">
        <CalendarClock size={16} /> {busy ? 'Scheduling in Betterway OS…' : pick ? `Book ${pick}` : 'Request a time'}
      </button>
    </form>
  );
}

/** Lead form: submits directly to Betterway OS (/api/os/leads) with honest sync status, advisor/partner attribution & email fallback. */
const GOALS = ['Buy a ready home', 'Off-plan handover', 'Switch bank', 'Equity release', 'Commercial'];
const RESIDENCIES = ['Expat resident', 'UAE National', 'GCC National', 'Non-resident'];
/** Price bands with a representative AED value: the office system reads a number. */
const PRICE_BANDS: [string, string][] = [
  ['Under AED 1.5M', '1000000'],
  ['AED 1.5M–3M', '2250000'],
  ['AED 3M–5M', '4000000'],
  ['Above AED 5M', '7500000'],
];
const TILE =
  'min-h-[48px] rounded-btn border px-3 py-3 text-start text-sm font-medium text-navy transition hover:-translate-y-px hover:border-teal hover:bg-teal-50 active:scale-[0.98] cursor-pointer';

export function LeadForm({
  topic = 'Mortgage enquiry',
  partnerMode = false,
}: {
  topic?: string;
  partnerMode?: boolean;
}) {
  const [f, setF] = useState({
    name: '',
    phone: '',
    email: '',
    residency: partnerMode ? 'Expat resident' : '',
    goal: partnerMode ? 'Buy a ready home' : '',
    price: '',
    agencyName: '',
    reraOrn: '',
    reraBrn: '',
  });
  const [partnerRef, setPartnerRef] = useState<string | undefined>(undefined);
  const [advisorNote, setAdvisorNote] = useState<string | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  /** Client enquiries: 0 what you need, 1 your situation, 2 how to reach you. Partner applications skip the steps. */
  const [step, setStep] = useState(partnerMode ? 2 : 0);
  const bandLabel = PRICE_BANDS.find(([, v]) => v === f.price)?.[0];
  const [synced, setSynced] = useState<{
    syncedToOs: boolean;
    referenceCode: string;
    assignedAdvisor?: { name: string; designation: string };
    osPortalUrl: string;
  } | null>(null);

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const ref = sp.get('ref') || sessionStorage.getItem('bw_partner_ref') || undefined;
      if (ref) {
        setPartnerRef(ref);
        sessionStorage.setItem('bw_partner_ref', ref);
      }
      const adv = sp.get('advisor') || undefined;
      if (adv) setAdvisorNote(adv);
    } catch {
      /* ignore */
    }
  }, []);

  const effectiveTopic = advisorNote ? `${topic} — Requested Specialist: ${advisorNote}` : topic;
  const msg = [
    effectiveTopic,
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Email: ${f.email || 'TBC'}`,
    partnerMode ? `Agency: ${f.agencyName || 'TBC'} | ORN: ${f.reraOrn || 'TBC'} | BRN: ${f.reraBrn || 'TBC'}` : `Residency: ${f.residency}`,
    !partnerMode ? `Goal: ${f.goal}` : '',
    !partnerMode ? `Property value: ${bandLabel || f.price || 'TBC'}` : '',
    partnerRef ? `Referral code: ${partnerRef}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const field =
    'mt-1.5 w-full rounded-btn border border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none focus:border-teal';

  if (synced) {
    return (
      <div className="card space-y-4">
        <div className="flex items-center gap-2.5 text-navy">
          {synced.syncedToOs ? (
            <CheckCircle2 size={22} className="shrink-0 text-teal" />
          ) : (
            <AlertCircle size={22} className="shrink-0 text-warn" />
          )}
          <div>
            <p className="text-base font-semibold text-navy">
              {synced.syncedToOs ? 'Enquiry received' : 'One more tap: send it by email'}
            </p>
            <p className="num text-xs text-slate">Reference: {synced.referenceCode}</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-slate">
          {synced.syncedToOs ? (
            <>
              Your profile has been routed to our Dubai advisory desk
              {synced.assignedAdvisor ? ` (${synced.assignedAdvisor.name})` : ''}. You can also open the Client Portal or keep an email copy.
            </>
          ) : (
            <>
              We could not confirm your enquiry reached us. Please tap <strong>Send via email</strong> below so our Dubai desk receives it right away.
            </>
          )}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          {synced.syncedToOs ? (
            <>
              <a href={HUB.clientApply} className="btn btn-primary">
                Complete your application <ArrowRight size={15} />
              </a>
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent(`${effectiveTopic} (${synced.referenceCode})`)}&body=${encodeURIComponent(msg)}`}
                className="btn btn-ghost"
              >
                Open email copy
              </a>
            </>
          ) : (
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent(`${effectiveTopic} (${synced.referenceCode})`)}&body=${encodeURIComponent(msg)}`}
              className="btn btn-primary"
            >
              <Mail size={15} /> Send via email now
            </a>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setSynced(null);
            if (!partnerMode) setStep(0);
          }}
          className="text-xs text-slate underline hover:text-navy cursor-pointer"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  const pickSituation = (next: Partial<typeof f>) => {
    const merged = { ...f, ...next };
    setF(merged);
    if (merged.residency && merged.price) setStep(2);
  };

  return (
    <form
      className="card grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
          const res = await submitWebsiteLeadToOs({
            ...f,
            topic: effectiveTopic,
            partnerRef,
            sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/contact',
          }, 'lead-form');
          setSynced(res);
        } finally {
          setBusy(false);
        }
      }}
    >
      {advisorNote && (
        <div className="rounded-2xl border border-brass/35 bg-teal-50 px-4 py-2.5 text-xs font-medium text-navy">
          Routing enquiry with specialist preference: <strong>{advisorNote}</strong>
        </div>
      )}
      {partnerRef && (
        <div className="bw-callout px-4 py-2 text-xs text-slate">
          Partner attribution active: <code className="font-mono font-semibold text-navy">{partnerRef}</code>
        </div>
      )}

      {!partnerMode && (
        <div>
          <div className="flex items-center justify-between text-xs text-slate">
            <span className="font-semibold text-navy">Check your options in three taps</span>
            <span className="num">Step {step + 1} of 3</span>
          </div>
          <div className="mt-2 flex gap-1.5" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`h-1 flex-1 rounded-full ${i < step ? 'bg-teal' : i === step ? 'bg-teal/45' : 'bg-line'}`} />
            ))}
          </div>
        </div>
      )}

      {!partnerMode && step === 0 && (
        <fieldset>
          <legend className="font-display text-lg font-semibold text-navy">What do you need?</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {GOALS.map((g) => (
              <button key={g} type="button" aria-pressed={f.goal === g} className={`${TILE} ${f.goal === g ? 'border-teal bg-teal-50' : 'border-line'}`}
                onClick={() => {
                  setF({ ...f, goal: g });
                  setStep(1);
                }}>
                {g}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {!partnerMode && step === 1 && (
        <div className="grid gap-4">
          <fieldset>
            <legend className="font-display text-lg font-semibold text-navy">Your residency</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {RESIDENCIES.map((r) => (
                <button key={r} type="button" aria-pressed={f.residency === r} className={`${TILE} ${f.residency === r ? 'border-teal bg-teal-50' : 'border-line'}`}
                  onClick={() => pickSituation({ residency: r })}>
                  {r}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display text-lg font-semibold text-navy">Property value</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {PRICE_BANDS.map(([label, v]) => (
                <button key={v} type="button" aria-pressed={f.price === v} className={`${TILE} num ${f.price === v ? 'border-teal bg-teal-50' : 'border-line'}`}
                  onClick={() => pickSituation({ price: v })}>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      {step === 2 && (
        <>
          {!partnerMode && (
            <p className="rounded-btn bg-mist px-3.5 py-2.5 text-xs text-slate">
              {[f.goal, f.residency, bandLabel].filter(Boolean).join(' · ')}
            </p>
          )}
          <label className="text-sm font-medium text-navy">
            Full name
            <input required autoComplete="name" className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-navy">
              Mobile or WhatsApp number
              <input required type="tel" autoComplete="tel" inputMode="tel" className={field} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
            </label>
            <label className="text-sm font-medium text-navy">
              Email address <span className="font-normal text-slate">(optional)</span>
              <input type="email" autoComplete="email" className={field} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
            </label>
          </div>

          {partnerMode && (
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="text-sm font-medium text-navy sm:col-span-3">
                Brokerage / agency name
                <input required className={field} value={f.agencyName} onChange={(e) => setF({ ...f, agencyName: e.target.value })} placeholder="e.g. Dubai Prime Realty LLC" />
              </label>
              <label className="text-sm font-medium text-navy sm:col-span-2">
                RERA ORN
                <input required className={field} value={f.reraOrn} onChange={(e) => setF({ ...f, reraOrn: e.target.value })} placeholder="e.g. ORN-51517" />
              </label>
              <label className="text-sm font-medium text-navy">
                RERA BRN
                <input className={field} value={f.reraBrn} onChange={(e) => setF({ ...f, reraBrn: e.target.value })} placeholder="e.g. BRN-12345" />
              </label>
            </div>
          )}

          <button type="submit" disabled={busy} className="btn btn-primary cursor-pointer">
            {busy ? 'Sending…' : partnerMode ? 'Submit partner application' : 'Get my options from an adviser'}
          </button>
          <p className="text-xs text-slate">
            {SITE.responsePromise}. Your details are handled under UAE PDPL. Prefer email?{' '}
            <a className="text-teal underline" href={`mailto:${SITE.email}?subject=${encodeURIComponent(effectiveTopic)}&body=${encodeURIComponent(msg)}`}>
              Open an email draft
            </a>
            .
          </p>
        </>
      )}

      {!partnerMode && step > 0 && (
        <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1 justify-self-start text-sm text-slate hover:text-navy cursor-pointer">
          <ArrowLeft size={14} className="rtl:-scale-x-100" /> Back
        </button>
      )}
    </form>
  );
}

/** Generic filter: renders children groups by tag. */
export function Filter({ items, tags }: { items: { tags: string[]; node: ReactNode }[]; tags: string[] }) {
  const [t, setT] = useState('All');
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="toolbar" aria-label="Filter">
        {['All', ...tags].map((x) => (
          <button key={x} type="button" aria-pressed={t === x} className={`chip cursor-pointer ${t === x ? 'chip-on' : ''}`} onClick={() => setT(x)}>
            {x}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">{items.filter((i) => t === 'All' || i.tags.includes(t)).map((i) => i.node)}</div>
    </>
  );
}
