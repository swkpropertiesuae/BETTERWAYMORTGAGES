'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { FIELD, LABEL, Notice, callApi } from './shared';

const clean = (msg?: string) => (msg || '').replace(/^[A-Z_]+:\s*/, '');

/** How a partner without a RERA card meets buyers. Betterway OS accepts only these values. */
export const AFFILIATE_SOURCES = [
  ['financial_adviser', 'Financial adviser or wealth manager'],
  ['accountant', 'Accountant, auditor or business setup'],
  ['corporate_hr', 'HR, relocation or corporate relations'],
  ['property_services', 'Property management, interiors or developer services'],
  ['community', 'Community, network or content creator'],
  ['past_client', 'Past Betterway client, friend or family'],
  ['other', 'Something else'],
] as const;

/**
 * Partner application: one form for everyone who introduces buyers. A RERA broker number is optional:
 * with one, Betterway OS files the application as a RERA agent (agency name required); without one,
 * as an affiliate (how they meet buyers plus the affiliate declaration). Staff approve it before the
 * partner can sign in.
 */
export function PartnerRegisterForm() {
  const [f, setF] = useState({ contactName: '', agencyName: '', email: '', phone: '', reraBrn: '', introducerSource: '', password: '' });
  const [agreement, setAgreement] = useState(false);
  const [declaration, setDeclaration] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [invitedBy, setInvitedBy] = useState('');
  const hasRera = f.reraBrn.trim().length > 0;

  // ?invite=CODE comes from a partner's refer-and-earn link; Betterway OS credits that partner.
  useEffect(() => {
    const invite = (new URLSearchParams(window.location.search).get('invite') || '').trim().toUpperCase();
    if (/^[A-Z0-9-]{3,20}$/.test(invite)) setInvitedBy(invite);
  }, []);

  if (done) {
    return (
      <div className="card space-y-3 text-center">
        <CheckCircle2 size={42} className="mx-auto text-teal" aria-hidden="true" />
        <h2 className="h3">Application received</h2>
        <p className="text-sm leading-relaxed text-slate">
          {`We check your details and send you our partner agreement. Once your account is approved you can sign in with ${f.email} to refer clients and follow each case.`}
        </p>
        <Link href="/partners/login" className="btn btn-ghost mx-auto">
          Partner sign-in
        </Link>
      </div>
    );
  }

  return (
    <form
      className="card grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        if (hasRera && f.agencyName.trim().length < 2) return setError('Add your agency name with your RERA number.');
        if (!hasRera && !f.introducerSource) return setError('Tell us how you meet buyers.');
        if (!agreement) return setError('Please accept the partner terms.');
        if (!hasRera && !declaration) return setError('Please confirm the declaration.');
        if (f.password.length < 8) return setError('Choose a password of at least 8 characters.');
        setBusy(true);
        const common = { contactName: f.contactName, agencyName: f.agencyName, email: f.email, phone: f.phone, password: f.password, agreement, invitedBy };
        const json = hasRera
          ? { ...common, partnerType: 'agent', reraBrn: f.reraBrn.trim() }
          : { ...common, partnerType: 'affiliate', introducerSource: f.introducerSource, affiliateDeclaration: declaration };
        const { ok, data } = await callApi('/api/partner/register', { json });
        setBusy(false);
        if (ok) setDone(true);
        else setError(clean(data.error) || 'We could not send your application. Please try again.');
      }}
    >
      {invitedBy && (
        <p className="rounded-btn border border-line bg-sand px-4 py-3 text-sm text-slate">
          You were invited by Betterway partner <span className="font-semibold text-ink">{invitedBy}</span>.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          Your full name
          <input required className={FIELD} autoComplete="name" value={f.contactName} onChange={(e) => setF({ ...f, contactName: e.target.value })} />
        </label>
        <label className={LABEL}>
          {hasRera ? 'Agency' : 'Company or agency (optional)'}
          <input required={hasRera} className={FIELD} autoComplete="organization" value={f.agencyName} onChange={(e) => setF({ ...f, agencyName: e.target.value })} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          Email
          <input required type="email" className={FIELD} autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        </label>
        <label className={LABEL}>
          Mobile
          <input required type="tel" inputMode="tel" className={FIELD} autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        </label>
      </div>
      <label className={LABEL}>
        RERA broker number (BRN), if you have one
        <input className={`${FIELD} num`} inputMode="numeric" value={f.reraBrn} onChange={(e) => setF({ ...f, reraBrn: e.target.value })} />
        <span className="mt-1 block text-xs font-normal text-slate">RERA agents and agencies add it here. No RERA card? Leave it blank: you can still partner with us.</span>
      </label>
      {!hasRera && (
        <label className={LABEL}>
          How do you meet buyers?
          <select required className={FIELD} value={f.introducerSource} onChange={(e) => setF({ ...f, introducerSource: e.target.value })}>
            <option value="" disabled>
              Choose one
            </option>
            {AFFILIATE_SOURCES.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className={LABEL}>
        Choose a password (8+ characters)
        <input required type="password" minLength={8} className={FIELD} autoComplete="new-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      </label>
      <label className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
        <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={agreement} onChange={(e) => setAgreement(e.target.checked)} />
        <span>
          I will introduce people only with their consent, and I agree that referral fees are paid only under a signed Betterway partner agreement.
        </span>
      </label>
      {!hasRera && (
        <label className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
          <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={declaration} onChange={(e) => setDeclaration(e.target.checked)} />
          <span>
            I do not work for a UAE bank or finance company. I will only introduce people: I will not give mortgage advice, negotiate property deals or present myself as
            Betterway.
          </span>
        </label>
      )}
      {error && <Notice tone="error">{error}</Notice>}
      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? 'Sending…' : 'Apply to become a partner'} {!busy && <ArrowRight size={16} className="rtl:-scale-x-100" />}
      </button>
      <p className="text-center text-xs text-slate">
        Already approved?{' '}
        <Link href="/partners/login" className="font-semibold text-teal underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

export function PartnerSignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <form
      className="card grid gap-4 !p-7 sm:!p-8"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        setPending(false);
        setBusy(true);
        const { ok, status, data } = await callApi('/api/partner/auth', { json: { action: 'login', email: email.trim(), password } });
        setBusy(false);
        if (ok) return router.push('/partners/dashboard');
        if (status === 403 && /waiting for approval/i.test(data.error || '')) setPending(true);
        setError(clean(data.error) || 'Sign-in failed. Please try again.');
      }}
    >
      <label className={LABEL}>
        Email
        <input required type="email" className={FIELD} autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className={LABEL}>
        Password
        <input required type="password" className={FIELD} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error && <Notice tone={pending ? 'info' : 'error'}>{error}</Notice>}
      <button type="submit" className="btn btn-primary w-full" disabled={busy}>
        <Lock size={15} /> {busy ? 'Checking…' : 'Sign in'}
      </button>
      <p className="text-center text-sm text-slate">
        Not a partner yet?{' '}
        <Link href="/partners/register" className="font-semibold text-teal underline">
          Apply
        </Link>
      </p>
    </form>
  );
}
