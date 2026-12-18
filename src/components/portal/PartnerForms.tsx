'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { FIELD, LABEL, Notice, callApi } from './shared';

const clean = (msg?: string) => (msg || '').replace(/^[A-Z_]+:\s*/, '');

export type PartnerType = 'agent' | 'affiliate';

const PARTNER_TYPES: { value: PartnerType; title: string; body: string }[] = [
  { value: 'agent', title: 'RERA agent or agency', body: 'You hold a RERA broker card (BRN) and sell or lease property.' },
  { value: 'affiliate', title: 'Affiliate', body: 'You know buyers but do not hold a RERA card: advisers, accountants, HR teams, past clients.' },
];

/** How an affiliate meets buyers. Betterway OS accepts only these values. */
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
 * Partner application. Creates a pending partner account in Betterway OS; staff approve it before the partner can sign in.
 * Two kinds: RERA agents and agencies (BRN required), and affiliates who introduce buyers without a RERA card.
 */
export function PartnerRegisterForm() {
  const [type, setType] = useState<PartnerType>('agent');
  const [f, setF] = useState({ contactName: '', agencyName: '', email: '', phone: '', reraBrn: '', reraOrn: '', introducerSource: '', password: '' });
  const [agreement, setAgreement] = useState(false);
  const [declaration, setDeclaration] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const affiliate = type === 'affiliate';

  const [invitedBy, setInvitedBy] = useState('');

  // /partners/register?type=affiliate opens the affiliate application.
  // ?invite=CODE comes from a partner's refer-and-earn link; Betterway OS credits that partner.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('type') === 'affiliate') setType('affiliate');
    const invite = (params.get('invite') || '').trim().toUpperCase();
    if (/^[A-Z0-9-]{3,20}$/.test(invite)) setInvitedBy(invite);
  }, []);

  if (done) {
    return (
      <div className="card space-y-3 text-center">
        <CheckCircle2 size={42} className="mx-auto text-teal" aria-hidden="true" />
        <h2 className="h3">Application received</h2>
        <p className="text-sm leading-relaxed text-slate">
          {affiliate
            ? `We check your details and send you our affiliate agreement. Once your account is approved you can sign in with ${f.email} to introduce buyers and follow them.`
            : `We check your RERA details and send you our introducer agreement. Once your account is approved you can sign in with ${f.email} to refer clients and follow them.`}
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
        if (!agreement) return setError(affiliate ? 'Please accept the affiliate terms.' : 'Please accept the introducer terms.');
        if (affiliate && !declaration) return setError('Please confirm the affiliate declaration.');
        if (affiliate && !f.introducerSource) return setError('Tell us how you meet buyers.');
        if (f.password.length < 8) return setError('Choose a password of at least 8 characters.');
        setBusy(true);
        const json = affiliate
          ? {
              partnerType: 'affiliate',
              contactName: f.contactName,
              agencyName: f.agencyName,
              email: f.email,
              phone: f.phone,
              introducerSource: f.introducerSource,
              password: f.password,
              agreement,
              affiliateDeclaration: declaration,
              invitedBy,
            }
          : { partnerType: 'agent', contactName: f.contactName, agencyName: f.agencyName, email: f.email, phone: f.phone, reraBrn: f.reraBrn, reraOrn: f.reraOrn, password: f.password, agreement, invitedBy };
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
      <fieldset>
        <legend className={LABEL}>I am applying as</legend>
        <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
          {PARTNER_TYPES.map((t) => (
            <label
              key={t.value}
              className={`flex cursor-pointer items-start gap-3 rounded-btn border p-4 transition ${
                type === t.value ? 'border-navy bg-white shadow-[0_0_0_1px_var(--color-navy)]' : 'border-line bg-white/60 hover:border-navy/40'
              }`}
            >
              <input
                type="radio"
                name="partnerType"
                value={t.value}
                checked={type === t.value}
                onChange={() => {
                  setType(t.value);
                  setError(null);
                }}
                className="mt-1 h-4 w-4 shrink-0 accent-[#070e1a]"
              />
              <span>
                <span className="block text-[15px] font-semibold text-navy">{t.title}</span>
                <span className="mt-0.5 block text-[13px] leading-relaxed text-slate">{t.body}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          Your full name
          <input required className={FIELD} autoComplete="name" value={f.contactName} onChange={(e) => setF({ ...f, contactName: e.target.value })} />
        </label>
        <label className={LABEL}>
          {affiliate ? 'Company (optional)' : 'Agency'}
          <input required={!affiliate} className={FIELD} autoComplete="organization" value={f.agencyName} onChange={(e) => setF({ ...f, agencyName: e.target.value })} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          {affiliate ? 'Email' : 'Work email'}
          <input required type="email" className={FIELD} autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        </label>
        <label className={LABEL}>
          Mobile
          <input required type="tel" inputMode="tel" className={FIELD} autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        </label>
      </div>
      {affiliate ? (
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
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={LABEL}>
            RERA BRN (your broker number)
            <input required className={`${FIELD} num`} value={f.reraBrn} onChange={(e) => setF({ ...f, reraBrn: e.target.value })} />
          </label>
          <label className={LABEL}>
            RERA ORN (agency number)
            <input className={`${FIELD} num`} value={f.reraOrn} onChange={(e) => setF({ ...f, reraOrn: e.target.value })} />
          </label>
        </div>
      )}
      <label className={LABEL}>
        Choose a password (8+ characters)
        <input required type="password" minLength={8} className={FIELD} autoComplete="new-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      </label>
      <label className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
        <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={agreement} onChange={(e) => setAgreement(e.target.checked)} />
        <span>
          {affiliate
            ? 'I will introduce people only with their consent, and I agree that referral fees are paid only under a signed Betterway affiliate agreement.'
            : 'I will refer clients only with their consent, and I agree that referral fees are paid only under a signed Betterway introducer agreement.'}
        </span>
      </label>
      {affiliate && (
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
        {busy ? 'Sending…' : affiliate ? 'Apply as an affiliate' : 'Apply as an agent'} {!busy && <ArrowRight size={16} className="rtl:-scale-x-100" />}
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
        Work email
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
