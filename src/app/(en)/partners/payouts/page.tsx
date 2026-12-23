import type { Metadata } from 'next';
import { HUB } from '@/data/hub-links';
import Link from 'next/link';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import { fitTitle } from '@/lib/seo-meta';

export const metadata: Metadata = { title: fitTitle('Partner Commercial & Settlement Terms'), robots: { index: false, follow: false } };

const TERMS = [
  ['Written introducer agreement', 'Any referral fee share, eligibility criteria and settlement schedule are governed strictly by a signed written agreement between Betterway and the licensed brokerage, introducer or affiliate.'],
  ['Client disclosure & consent', 'Buyers must consent to the introduction and may request written disclosure of any referral remuneration in accordance with UAE consumer protection principles.'],
  ['Disbursement & invoice verification', 'Referral settlements apply only to completed loans after bank disbursement and lender commission receipt. Agencies and companies submit a compliant UAE tax invoice; affiliates are paid only through the payment route set out in their signed affiliate agreement.'],
] as const;

export default function Page() {
  return (
    <AppShell heading="Commercial &amp; settlement principles" sub="We do not publish generic commission percentages or sample payout tables online. Commercial schedules are agreed in writing with each verified partner, whether a RERA agency or an affiliate." title="Partner Hub" nav={HUB_NAV} active="/partners/payouts">
      <div className="card">
        <div className="mt-6 space-y-4">
          {TERMS.map(([h, p]) => (
            <div key={h} className="bw-callout p-4">
              <h2 className="font-display text-base font-semibold text-navy">{h}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">{p}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link href={HUB.partnerApply} className="btn btn-primary">
            Request written partner terms
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
