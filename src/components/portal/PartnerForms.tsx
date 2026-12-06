'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { FIELD, LABEL, Notice, callApi } from './shared';

const clean = (msg?: string) => (msg || '').replace(/^[A-Z_]+:\s*/, '');

/** Agent application. Creates a pending partner account in Betterway OS; staff approve it before the agent can sign in. */
export function PartnerRegisterForm() {
  const [f, setF] = useState({ contactName: '', agencyName: '', email: '', phone: '', reraBrn: '', reraOrn: '', password: '' });
  const [agreement, setAgreement] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="card space-y-3 text-center">
        <CheckCircle2 size={42} className="mx-auto text-teal" aria-hidden="true" />
        <h2 className="h3">Application received</h2>
        <p className="text-sm leading-relaxed text-slate">
          We check your RERA details and send you our introducer agreement. Once your account is approved you can sign in with {f.email} to refer clients and follow them.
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
        if (!agreement) return setError('Please accept the introducer terms.');
        if (f.password.length < 8) return setError('Choose a password of at least 8 characters.');
        setBusy(true);
        const { ok, data } = await callApi('/api/partner/register', { json: { ...f, agreement } });
        setBusy(false);
        if (ok) setDone(true);
        else setError(clean(data.error) || 'We could not send your application. Please try again.');
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          Your full name
          <input required className={FIELD} autoComplete="name" value={f.contactName} onChange={(e) => setF({ ...f, contactName: e.target.value })} />
        </label>
        <label className={LABEL}>
          Agency
          <input required className={FIELD} autoComplete="organization" value={f.agencyName} onChange={(e) => setF({ ...f, agencyName: e.target.value })} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          Work email
          <input required type="email" className={FIELD} autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        </label>
        <label className={LABEL}>
          Mobile
          <input required type="tel" inputMode="tel" className={FIELD} autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        </label>
      </div>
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
      <label className={LABEL}>
        Choose a password (8+ characters)
        <input required type="password" minLength={8} className={FIELD} autoComplete="new-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      </label>
      <label className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
        <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={agreement} onChange={(e) => setAgreement(e.target.checked)} />
        <span>I will refer clients only with their consent, and I agree that referral fees are paid only under a signed Betterway introducer agreement.</span>
      </label>
      {error && <Notice tone="error">{error}</Notice>}
      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? 'Sending…' : 'Apply as a partner'} {!busy && <ArrowRight size={16} className="rtl:-scale-x-100" />}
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
