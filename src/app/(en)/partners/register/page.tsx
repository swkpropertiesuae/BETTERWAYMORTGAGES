import type { Metadata } from 'next';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import { LeadForm } from '@/components/client';

export const metadata: Metadata = { title: 'Partner Programme Enquiry', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <AppShell heading="Enquire about our real estate partner programme" sub="Share your brokerage name, RERA registration details and contact information. Our team will respond with onboarding requirements and written introducer terms." title="Partner Hub" nav={HUB_NAV} active="/partners/register">
      <div className="max-w-xl">
        <LeadForm topic="Partner Hub enquiry (RERA brokerage onboarding)" partnerMode />
      </div>
    </AppShell>
  );
}
