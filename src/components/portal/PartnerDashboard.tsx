'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Copy, HandCoins, LogOut, Send, Users } from 'lucide-react';
import { SITE } from '@/data/site';
import { FIELD, LABEL, Notice, aed, callApi, fmtDate } from './shared';

type Referral = { ref: string; clientFirstName: string; stage: string; stageOrder: number; submittedAt: string; updatedAt: string };
type Payout = { id: string; caseRefId: string; clientFirstName: string; amountAed: number; status: 'pending' | 'approved' | 'paid'; paidAt?: string; createdAt: string };
type Partner = { code: string; agencyName: string; contactName: string; payouts: Payout[] };

const PAYOUT_LABEL: Record<Payout['status'], [string, string]> = {
  pending: ['Pending', 'border-line bg-[#fbfaf7] text-slate'],
  approved: ['Approved', 'border-[#e6d6aa] bg-[#faf5e8] text-[#8a6518]'],
  paid: ['Paid', 'border-[#c5e4da] bg-teal-50 text-teal-700'],
};

const clean = (msg?: string) => (msg || '').replace(/^[A-Z_]+:\s*/, '');

/** Signed-in partner: their referred clients (first name and stage only), their payouts, and a referral form. */
export default function PartnerDashboard() {
  const router = useRouter();
  const [partner, setPartner] = useState<Partner | null>(null);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [r, setR] = useState({ clientName: '', clientPhone: '', clientEmail: '', propertyPriceAed: '', note: '' });
  const [consent, setConsent] = useState(false);

  const apply = (data: { partner?: Partner; referrals?: Referral[] }) => {
    if (data.partner) setPartner(data.partner);
    if (data.referrals) setReferrals(data.referrals);
  };

  const load = useCallback(async () => {
    const { ok, status, data } = await callApi<{ partner?: Partner; referrals?: Referral[] }>('/api/partner/me');
    if (status === 401) {
      router.replace('/partners/login');
      return;
    }
    if (ok) apply(data);
    else setError(clean(data.error) || 'Your partner account could not be loaded.');
    setLoading(false);
  }, [router]);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading) return <div className="card animate-pulse text-sm text-slate">Loading your referrals…</div>;
  if (!partner) return <Notice tone="error">{error || 'Your partner account could not be loaded.'}</Notice>;

  const link = `${SITE.url}/apply?ref=${partner.code}`;
  const owed = partner.payouts.filter((p) => p.status !== 'paid').reduce((s, p) => s + p.amountAed, 0);
  const paid = partner.payouts.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amountAed, 0);

  return (
    <div className="grid gap-6">
      <div className="card flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">{partner.agencyName}</p>
          <p className="mt-1 text-lg font-semibold text-navy">{partner.contactName}</p>
          <p className="mt-1 text-sm text-slate">
            Partner code <code className="num font-semibold text-navy">{partner.code}</code>
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost !py-2 text-sm"
          onClick={async () => {
            await callApi('/api/partner/auth', { json: { action: 'logout' } });
            router.replace('/partners/login');
          }}
        >
          <LogOut size={15} /> Sign out
        </button>
        <div className="w-full rounded-2xl border border-line bg-[#fbfaf7] p-3.5">
          <p className="text-xs font-semibold text-navy">Your client application link</p>
          <div className="mt-2 flex gap-2">
            <input readOnly value={link} className={`${FIELD} !mt-0 num text-sm`} aria-label="Your client application link" onFocus={(e) => e.currentTarget.select()} />
            <button
              type="button"
              className="btn btn-primary !px-4"
              onClick={() => {
                void navigator.clipboard?.writeText(link).then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                });
              }}
              aria-label="Copy link"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
          <p className="mt-2 text-xs text-slate">Clients who apply through this link are linked to you automatically.</p>
        </div>
      </div>

      {error && <Notice tone="error">{error}</Notice>}
      {flash && <Notice tone="success">{flash}</Notice>}

      <section className="card" aria-labelledby="ref-h">
        <h2 id="ref-h" className="h3 mb-3 flex items-center gap-2">
          <Users size={18} className="text-teal" /> Your referrals <span className="num text-base font-normal text-slate">({referrals.length})</span>
        </h2>
        {referrals.length === 0 ? (
          <p className="text-sm text-slate">No referrals yet. Share your link or refer a client below.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase tracking-[0.08em] text-slate">
                  <th className="py-2 pe-3 font-semibold">Client</th>
                  <th className="py-2 pe-3 font-semibold">Reference</th>
                  <th className="py-2 pe-3 font-semibold">Stage</th>
                  <th className="py-2 font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {referrals.map((x) => (
                  <tr key={x.ref}>
                    <td className="py-2.5 pe-3 font-medium text-ink">{x.clientFirstName}</td>
                    <td className="num py-2.5 pe-3 text-slate">{x.ref}</td>
                    <td className="py-2.5 pe-3">
                      <span className="text-navy">{x.stage}</span>
                      <span className="mt-1 block h-1.5 w-28 overflow-hidden rounded-full bg-line">
                        <span className="block h-full rounded-full bg-teal" style={{ width: `${Math.min(100, (x.stageOrder / 10) * 100)}%` }} />
                      </span>
                    </td>
                    <td className="py-2.5 text-slate">{fmtDate(x.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-3 text-xs text-slate">You see each client&rsquo;s first name and stage. Their documents, income and bank details stay private.</p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card" aria-labelledby="pay-h">
          <h2 id="pay-h" className="h3 mb-1 flex items-center gap-2">
            <HandCoins size={18} className="text-teal" /> Payouts
          </h2>
          <p className="mb-3 text-sm text-slate">
            Due <strong className="num text-navy">{aed(owed)}</strong> · paid <strong className="num text-navy">{aed(paid)}</strong>
          </p>
          {partner.payouts.length === 0 ? (
            <p className="text-sm text-slate">Payouts appear here once a referred client completes and the fee is approved under your agreement.</p>
          ) : (
            <ul className="divide-y divide-line">
              {partner.payouts.map((p) => {
                const [label, cls] = PAYOUT_LABEL[p.status];
                return (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <span>
                      <span className="font-medium text-ink">{p.clientFirstName}</span> <span className="num text-xs text-slate">{p.caseRefId}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <strong className="num text-navy">{aed(p.amountAed)}</strong>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${cls}`}>{label}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="card" aria-labelledby="new-h">
          <h2 id="new-h" className="h3 mb-3 flex items-center gap-2">
            <Send size={18} className="text-teal" /> Refer a client
          </h2>
          <form
            className="grid gap-3"
            onSubmit={async (e) => {
              e.preventDefault();
              setError(null);
              setFlash(null);
              if (!consent) return setError('Confirm the client agreed to be contacted.');
              setBusy(true);
              const { ok, data } = await callApi<{ referenceCode?: string; partner?: Partner; referrals?: Referral[] }>('/api/partner/referrals', {
                json: { ...r, propertyPriceAed: Number(r.propertyPriceAed.replace(/[^0-9]/g, '')) || undefined, clientConsent: true },
              });
              setBusy(false);
              if (ok) {
                apply(data);
                setFlash(`Referral sent${data.referenceCode ? ` (${data.referenceCode})` : ''}. An advisor will call your client.`);
                setR({ clientName: '', clientPhone: '', clientEmail: '', propertyPriceAed: '', note: '' });
                setConsent(false);
              } else setError(clean(data.error) || 'Referral not sent. Please try again.');
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={LABEL}>
                Client name
                <input required className={FIELD} value={r.clientName} onChange={(e) => setR({ ...r, clientName: e.target.value })} />
              </label>
              <label className={LABEL}>
                Client mobile
                <input required type="tel" inputMode="tel" className={FIELD} value={r.clientPhone} onChange={(e) => setR({ ...r, clientPhone: e.target.value })} />
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={LABEL}>
                Client email (optional)
                <input type="email" className={FIELD} value={r.clientEmail} onChange={(e) => setR({ ...r, clientEmail: e.target.value })} />
              </label>
              <label className={LABEL}>
                Property price (AED, optional)
                <input inputMode="numeric" className={FIELD} value={r.propertyPriceAed} onChange={(e) => setR({ ...r, propertyPriceAed: e.target.value })} />
              </label>
            </div>
            <label className={LABEL}>
              Note for the advisor (optional)
              <textarea rows={2} maxLength={800} className={FIELD} value={r.note} onChange={(e) => setR({ ...r, note: e.target.value })} />
            </label>
            <label className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
              <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#0e6954]" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              My client agreed that Betterway may contact them about a mortgage.
            </label>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? 'Sending…' : 'Send referral'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
