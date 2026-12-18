// Maps Betterway OS partner-portal responses (/api/v1/partner-portal/me and /referrals)
// to the shape the website's partner dashboard renders.

export type Referral = { ref: string; clientFirstName: string; stage: string; stageOrder: number; submittedAt: string; updatedAt: string };
export type Payout = { id: string; ref: string; amountAed: number; status: 'pending' | 'approved' | 'paid'; date: string };
export type Partner = { code: string; agencyName: string; contactName: string; payouts: Payout[] };

type OsPartner = { partnerCode?: string; companyName?: string; contactName?: string };
type OsPayout = { id?: string | number; payoutNo?: string; amountAed?: number; totalAed?: number; status?: string; payoutDate?: string | null; createdAt?: string };
export type OsPartnerResponse = { partner?: OsPartner; referrals?: Referral[]; payouts?: OsPayout[] };

// OS payout states; cancelled or rejected payouts are not shown to the partner.
const STATUS: Record<string, Payout['status']> = {
  Draft: 'pending',
  'Pending Dual-Owner Approval': 'pending',
  Approved: 'approved',
  Paid: 'paid',
};

export function toPartner(data: OsPartnerResponse): Partner | null {
  if (!data.partner) return null;
  const payouts: Payout[] = [];
  for (const p of data.payouts ?? []) {
    const status = STATUS[String(p.status)];
    if (!status) continue;
    payouts.push({
      id: String(p.id ?? p.payoutNo ?? ''),
      ref: p.payoutNo || '',
      amountAed: Number(p.totalAed ?? p.amountAed) || 0,
      status,
      date: p.payoutDate || p.createdAt || '',
    });
  }
  return {
    code: data.partner.partnerCode || '',
    agencyName: data.partner.companyName || '',
    contactName: data.partner.contactName || '',
    payouts,
  };
}

export const toReferrals = (data: OsPartnerResponse): Referral[] | null => (Array.isArray(data.referrals) ? data.referrals : null);
