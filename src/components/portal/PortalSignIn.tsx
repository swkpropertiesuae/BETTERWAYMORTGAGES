'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, KeyRound, Lock } from 'lucide-react';
import { SITE } from '@/data/site';
import { FIELD, LABEL, Notice, callApi } from './shared';

const clean = (msg?: string) => (msg || '').replace(/^[A-Z_]+:\s*/, '');

/** Client sign-in on the website. First-time clients whose advisor opened the case set their password here. */
export default function PortalSignIn() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'activate'>('login');
  const [refId, setRefId] = useState('');
  const [password, setPassword] = useState('');
  const [tempPassword, setTempPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const json =
      mode === 'login'
        ? { action: 'login', refId: refId.trim(), password }
        : { action: 'signup', refId: refId.trim(), tempPassword: tempPassword.trim(), newPassword };
    const { ok, data } = await callApi('/api/portal/auth', { json });
    setBusy(false);
    if (ok) {
      router.push('/portal/dashboard');
      return;
    }
    const msg = clean(data.error);
    if (/First-time login/i.test(msg)) {
      setMode('activate');
      setTempPassword(password);
      setPassword('');
      setError('This is your first sign-in. Set your own password below.');
      return;
    }
    setError(msg || 'Sign-in failed. Please try again.');
  };

  return (
    <div className="card !p-7 sm:!p-8">
      <div className="mb-5 flex gap-1 rounded-full border border-line bg-[#fbfaf7] p-1" role="tablist" aria-label="Sign-in type">
        {(
          [
            ['login', 'Sign in'],
            ['activate', 'First time'],
          ] as const
        ).map(([m, l]) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m);
              setError(null);
            }}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${mode === m ? 'bg-navy text-white' : 'text-slate hover:text-navy'}`}
          >
            {l}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="grid gap-4">
        <label className={LABEL}>
          Application reference
          <input className={`${FIELD} num uppercase`} autoComplete="username" placeholder="BW-LGN-2026-1234" value={refId} onChange={(e) => setRefId(e.target.value)} required />
        </label>
        {mode === 'login' ? (
          <label className={LABEL}>
            Password
            <input className={FIELD} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
        ) : (
          <>
            <label className={LABEL}>
              Temporary password from your advisor
              <input className={`${FIELD} num`} autoComplete="one-time-code" placeholder="BW-XXXX-XXXX" value={tempPassword} onChange={(e) => setTempPassword(e.target.value)} required />
            </label>
            <label className={LABEL}>
              Choose your own password (8+ characters)
              <input className={FIELD} type="password" autoComplete="new-password" minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            </label>
          </>
        )}
        {error && <Notice tone={/first sign-in/i.test(error) ? 'info' : 'error'}>{error}</Notice>}
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {mode === 'login' ? <Lock size={15} /> : <KeyRound size={15} />}
          {busy ? 'Checking…' : mode === 'login' ? 'Sign in' : 'Set password and sign in'}
          {!busy && <ArrowRight size={16} className="rtl:-scale-x-100" />}
        </button>
      </form>

      <div className="mt-6 space-y-2 border-t border-line pt-5 text-center text-sm text-slate">
        <p>
          New to Betterway?{' '}
          <Link href="/apply" className="font-semibold text-teal underline">
            Apply online
          </Link>
        </p>
        <p>
          Forgot your password? Email{' '}
          <a href={`mailto:${SITE.supportEmail}?subject=Portal%20password%20reset`} className="font-semibold text-teal underline">
            {SITE.supportEmail}
          </a>{' '}
          with your reference.
        </p>
        <p>
          <Link href="/partners/login" className="underline hover:text-navy">
            Partner agent sign-in
          </Link>
          {' · '}
          <a href={SITE.osLoginUrl} className="underline hover:text-navy">
            Staff sign-in
          </a>
        </p>
      </div>
    </div>
  );
}
