import type { Metadata } from 'next';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import PartnerDashboard from '@/components/portal/PartnerDashboard';

export const metadata: Metadata = { title: 'My Referrals · Partner Hub', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <AppShell live title="Partner Hub" heading="Your referrals" sub="Each client's stage and your payouts, updated by our team as the case moves." nav={HUB_NAV} active="/partners/dashboard">
      <PartnerDashboard />
    </AppShell>
  );
}
