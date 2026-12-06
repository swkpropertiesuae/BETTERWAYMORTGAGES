'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { SITE } from '@/data/site';
import { trackLead, newEventId } from '@/lib/analytics';
import { FIELD, LABEL, Notice, aed, callApi } from './shared';

type Residency = 'expat_resident' | 'uae_national' | 'non_resident';
type Employment = 'salaried' | 'self_employed_full' | 'self_employed_low_doc' | 'non_resident';

const TRANSACTIONS = [
  ['Resale Purchase (Secondary)', 'Buying a ready home'],
  ['Off-Plan Finance', 'Buying off-plan'],
  ['Handover Payment (SOA)', 'Paying an off-plan handover'],
  ['Buy-Out (Refinance)', 'Moving my mortgage to another bank'],
  ['Equity Refinance', 'Releasing equity from my home'],
  ['Non-Resident Purchase', 'Buying from abroad (non-resident)'],
] as const;

const STEPS = ['About you', 'Income', 'Property', 'Consent'] as const;

const RESIDENCY_FROM_QUERY: Record<string, Residency> = {
  resident: 'expat_resident',
  gcc: 'expat_resident',
  national: 'uae_national',
  'non-resident': 'non_resident',
};

const num = (v: string) => Number(String(v).replace(/[^0-9.]/g, '')) || 0;

/** Online mortgage application. Creates the case in Betterway OS and signs the client in to upload documents. */
export default function ApplicationForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ refId: string } | null>(null);
  const [partnerRef, setPartnerRef] = useState('');
  const [a, setA] = useState({
    fullName: '',
    email: '',
    phone: '',
    nationality: '',
    residency: 'expat_resident' as Residency,
    employmentType: 'salaried' as Employment,
    employerOrCompanyName: '',
    monthlyIncomeAed: '',
    existingEmisAed: '',
    creditCardLimitsAed: '',
  });
  const [withCo, setWithCo] = useState(false);
  const [co, setCo] = useState({ fullName: '', email: '', phone: '', relationshipToMain: 'Spouse', monthlyIncomeAed: '' });
  const [p, setP] = useState({
    transactionType: 'Resale Purchase (Secondary)',
    emirate: 'Dubai',
    community: '',
    propertyType: 'Apartment',
    propertyValueAed: '',
    requestedLoanAed: '',
    tenureYears: '25',
  });
  const [consent, setConsent] = useState({ creditCheck: false, shareWithBanks: false, privacyNotice: false });
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const ref = q.get('ref') || sessionStorage.getItem('bw_partner_ref') || '';
      if (ref) {
        setPartnerRef(ref.toUpperCase());
        sessionStorage.setItem('bw_partner_ref', ref);
      }
      const price = num(q.get('price') || '');
      const loan = num(q.get('loan') || '');
      const income = num(q.get('income') || '');
      const res = RESIDENCY_FROM_QUERY[q.get('residency') || ''];
      if (price) setP((x) => ({ ...x, propertyValueAed: String(price), requestedLoanAed: loan ? String(loan) : x.requestedLoanAed }));
      if (income) setA((x) => ({ ...x, monthlyIncomeAed: String(income) }));
      if (res) setA((x) => ({ ...x, residency: res, employmentType: res === 'non_resident' ? 'non_resident' : x.employmentType }));
    } catch {
      /* ignore */
    }
  }, []);

  const value = num(p.propertyValueAed);
  const loan = num(p.requestedLoanAed) || Math.round(value * 0.8);
  const ltv = value ? Math.round((loan / value) * 100) : 0;

  const stepError = useMemo(() => {
    if (step === 0) {
      if (a.fullName.trim().length < 3) return 'Enter your full name as on your passport.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email)) return 'Enter a valid email address.';
      if (!/^[+\d][\d\s\-()]{6,26}$/.test(a.phone)) return 'Enter a valid mobile number, with country code.';
    }
    if (step === 1) {
      if (!num(a.monthlyIncomeAed)) return 'Enter your monthly income in AED.';
      if (withCo && (co.fullName.trim().length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(co.email) || !/^[+\d][\d\s\-()]{6,26}$/.test(co.phone))) {
        return "Enter the co-borrower's name, email and mobile number, or remove the co-borrower.";
      }
    }
    if (step === 2) {
      if (value < 100_000) return 'Enter the property value in AED.';
      if (loan > value) return 'The loan cannot be more than the property value.';
    }
    if (step === 3) {
      if (!consent.creditCheck || !consent.shareWithBanks || !consent.privacyNotice) return 'Please tick all three consents to apply.';
      if (password.length < 8) return 'Choose a portal password of at least 8 characters.';
      if (password !== password2) return 'The two passwords do not match.';
    }
    return null;
  }, [step, a, withCo, co, value, loan, consent, password, password2]);

  const next = () => {
    if (stepError) return setError(stepError);
    setError(null);
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submit = async () => {
    if (stepError) return setError(stepError);
    setError(null);
    setBusy(true);
    const eventId = newEventId();
    const { ok, data } = await callApi<{ refId?: string }>('/api/apply', {
      json: {
        applicant: {
          ...a,
          monthlyIncomeAed: num(a.monthlyIncomeAed),
          existingEmisAed: num(a.existingEmisAed),
          creditCardLimitsAed: num(a.creditCardLimitsAed),
        },
        coBorrower: withCo ? { ...co, monthlyIncomeAed: num(co.monthlyIncomeAed), residency: a.residency } : null,
        property: { ...p, propertyValueAed: value, requestedLoanAed: loan, tenureYears: num(p.tenureYears) || 25 },
        consent,
        password,
        partnerRef: partnerRef || undefined,
        sourcePage: window.location.pathname,
        locale: document.documentElement.lang || 'en',
        eventId,
        website: honeypot,
      },
    });
    setBusy(false);
    if (!ok || !data.refId) {
      setError(data.error || 'We could not send your application. Please try again.');
      return;
    }
    trackLead({ formId: 'online-application', eventId, topic: 'Online mortgage application', referenceCode: data.refId, syncedToOs: true, email: a.email, phone: a.phone });
    setDone({ refId: data.refId });
  };

  if (done) {
    return (
      <div className="card space-y-4 text-center">
        <CheckCircle2 size={44} className="mx-auto text-teal" aria-hidden="true" />
        <h2 className="h3">Application received</h2>
        <p className="text-sm text-slate">
          Your reference is <strong className="num text-navy">{done.refId}</strong>. Keep it: you sign in with it and your password.
        </p>
        <p className="text-sm text-slate">Next, upload your documents. An advisor will call you within one working day.</p>
        <button type="button" className="btn btn-primary mx-auto" onClick={() => router.push('/portal/dashboard')}>
          Upload my documents <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="card !p-6 sm:!p-8">
      <ol className="mb-6 grid grid-cols-4 gap-2" aria-label="Application steps">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined} className="text-center">
            <span className={`block h-1.5 rounded-full ${i <= step ? 'bg-teal' : 'bg-line'}`} />
            <span className={`mt-1.5 block text-[11.5px] font-semibold ${i === step ? 'text-navy' : 'text-slate'}`}>{s}</span>
          </li>
        ))}
      </ol>

      {partnerRef && <p className="mb-4 text-xs text-slate">Referred by partner <code className="font-mono font-semibold text-navy">{partnerRef}</code></p>}

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step < STEPS.length - 1) next();
          else void submit();
        }}
        className="grid gap-4"
      >
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" aria-hidden="true" />

        {step === 0 && (
          <>
            <label className={LABEL}>
              Full name (as on your passport)
              <input className={FIELD} autoComplete="name" value={a.fullName} onChange={(e) => setA({ ...a, fullName: e.target.value })} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={LABEL}>
                Email
                <input className={FIELD} type="email" autoComplete="email" value={a.email} onChange={(e) => setA({ ...a, email: e.target.value })} />
              </label>
              <label className={LABEL}>
                Mobile (with country code)
                <input className={FIELD} type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 50 123 4567" value={a.phone} onChange={(e) => setA({ ...a, phone: e.target.value })} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={LABEL}>
                Nationality
                <input className={FIELD} autoComplete="country-name" value={a.nationality} onChange={(e) => setA({ ...a, nationality: e.target.value })} />
              </label>
              <label className={LABEL}>
                Residency
                <select className={FIELD} value={a.residency} onChange={(e) => setA({ ...a, residency: e.target.value as Residency })}>
                  <option value="expat_resident">UAE resident (expat)</option>
                  <option value="uae_national">UAE national</option>
                  <option value="non_resident">Living outside the UAE</option>
                </select>
              </label>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={LABEL}>
                Employment
                <select className={FIELD} value={a.employmentType} onChange={(e) => setA({ ...a, employmentType: e.target.value as Employment })}>
                  <option value="salaried">Salaried</option>
                  <option value="self_employed_full">Self-employed (audited accounts)</option>
                  <option value="self_employed_low_doc">Self-employed (bank statements)</option>
                  <option value="non_resident">Employed outside the UAE</option>
                </select>
              </label>
              <label className={LABEL}>
                Employer or company
                <input className={FIELD} autoComplete="organization" value={a.employerOrCompanyName} onChange={(e) => setA({ ...a, employerOrCompanyName: e.target.value })} />
              </label>
            </div>
            <label className={LABEL}>
              Monthly income before deductions (AED)
              <input className={FIELD} inputMode="numeric" value={a.monthlyIncomeAed} onChange={(e) => setA({ ...a, monthlyIncomeAed: e.target.value })} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={LABEL}>
                Current monthly loan payments (AED)
                <input className={FIELD} inputMode="numeric" placeholder="0" value={a.existingEmisAed} onChange={(e) => setA({ ...a, existingEmisAed: e.target.value })} />
              </label>
              <label className={LABEL}>
                Total credit card limits (AED)
                <input className={FIELD} inputMode="numeric" placeholder="0" value={a.creditCardLimitsAed} onChange={(e) => setA({ ...a, creditCardLimitsAed: e.target.value })} />
              </label>
            </div>
            <label className="flex items-center gap-2.5 text-sm font-medium text-navy">
              <input type="checkbox" className="h-4 w-4 accent-[#0e6954]" checked={withCo} onChange={(e) => setWithCo(e.target.checked)} />
              Someone is applying with me (co-borrower)
            </label>
            {withCo && (
              <div className="grid gap-4 rounded-2xl border border-line bg-[#fbfaf7] p-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className={LABEL}>
                    Co-borrower full name
                    <input className={FIELD} value={co.fullName} onChange={(e) => setCo({ ...co, fullName: e.target.value })} />
                  </label>
                  <label className={LABEL}>
                    Relationship to you
                    <select className={FIELD} value={co.relationshipToMain} onChange={(e) => setCo({ ...co, relationshipToMain: e.target.value })}>
                      {['Spouse', 'Parent', 'Sibling', 'Child', 'Business Partner', 'Co-Investor'].map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className={LABEL}>
                    Email
                    <input className={FIELD} type="email" value={co.email} onChange={(e) => setCo({ ...co, email: e.target.value })} />
                  </label>
                  <label className={LABEL}>
                    Mobile
                    <input className={FIELD} type="tel" inputMode="tel" value={co.phone} onChange={(e) => setCo({ ...co, phone: e.target.value })} />
                  </label>
                  <label className={LABEL}>
                    Monthly income (AED)
                    <input className={FIELD} inputMode="numeric" value={co.monthlyIncomeAed} onChange={(e) => setCo({ ...co, monthlyIncomeAed: e.target.value })} />
                  </label>
                </div>
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <label className={LABEL}>
              What do you need?
              <select className={FIELD} value={p.transactionType} onChange={(e) => setP({ ...p, transactionType: e.target.value })}>
                {TRANSACTIONS.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className={LABEL}>
                Emirate
                <select className={FIELD} value={p.emirate} onChange={(e) => setP({ ...p, emirate: e.target.value })}>
                  {['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Umm Al Quwain', 'Fujairah'].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label className={`${LABEL} sm:col-span-2`}>
                Community or project (if known)
                <input className={FIELD} placeholder="e.g. Dubai Hills Estate" value={p.community} onChange={(e) => setP({ ...p, community: e.target.value })} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className={LABEL}>
                Property type
                <select className={FIELD} value={p.propertyType} onChange={(e) => setP({ ...p, propertyType: e.target.value })}>
                  {['Apartment', 'Villa', 'Townhouse', 'Commercial', 'Land'].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label className={LABEL}>
                Property value (AED)
                <input className={FIELD} inputMode="numeric" value={p.propertyValueAed} onChange={(e) => setP({ ...p, propertyValueAed: e.target.value })} />
              </label>
              <label className={LABEL}>
                Loan you need (AED)
                <input className={FIELD} inputMode="numeric" placeholder={value ? String(Math.round(value * 0.8)) : ''} value={p.requestedLoanAed} onChange={(e) => setP({ ...p, requestedLoanAed: e.target.value })} />
              </label>
            </div>
            {value > 0 && (
              <p className="text-xs text-slate">
                Loan {aed(loan)} · {ltv}% of the property value. Your advisor checks this against Central Bank limits for your profile.
              </p>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-navy">Your consent</legend>
              {(
                [
                  ['creditCheck', 'I agree that Betterway and the banks I apply to may check my credit report with Al Etihad Credit Bureau (AECB).'],
                  ['shareWithBanks', 'I agree that Betterway may share my application and documents with the UAE banks it selects for me.'],
                  ['privacyNotice', 'I have read the privacy notice and agree that Betterway stores my information to process this application.'],
                ] as const
              ).map(([k, text]) => (
                <label key={k} className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-3.5 py-3 text-sm leading-relaxed text-ink">
                  <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={consent[k]} onChange={(e) => setConsent({ ...consent, [k]: e.target.checked })} />
                  <span>
                    {text}
                    {k === 'privacyNotice' && (
                      <>
                        {' '}
                        <Link href="/privacy-and-cbuae-disclosure" target="_blank" className="font-semibold text-teal underline">
                          Read it
                        </Link>
                      </>
                    )}
                  </span>
                </label>
              ))}
            </fieldset>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={LABEL}>
                Choose a portal password
                <input className={FIELD} type="password" autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
              </label>
              <label className={LABEL}>
                Repeat password
                <input className={FIELD} type="password" autoComplete="new-password" value={password2} onChange={(e) => setPassword2(e.target.value)} />
              </label>
            </div>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-slate">
              <Lock size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              You will sign in with your application reference and this password to upload documents and follow your application. No fee is charged to apply.
            </p>
          </>
        )}

        {error && <Notice tone="error">{error}</Notice>}

        <div className="mt-2 flex items-center justify-between gap-3">
          {step > 0 ? (
            <button type="button" className="btn btn-ghost" onClick={() => { setError(null); setStep(step - 1); }}>
              <ArrowLeft size={16} className="rtl:-scale-x-100" /> Back
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {step < STEPS.length - 1 ? (
              <>
                Continue <ArrowRight size={16} className="rtl:-scale-x-100" />
              </>
            ) : busy ? (
              'Sending…'
            ) : (
              <>
                <ShieldCheck size={16} /> Submit application
              </>
            )}
          </button>
        </div>
      </form>
      <p className="mt-6 text-center text-xs text-slate">
        Already applied?{' '}
        <Link href="/portal/login" className="font-semibold text-teal underline">
          Sign in
        </Link>{' '}
        · Questions? Call <a href={SITE.phoneHref} className="font-semibold text-teal underline">{SITE.phone}</a>
      </p>
    </div>
  );
}
