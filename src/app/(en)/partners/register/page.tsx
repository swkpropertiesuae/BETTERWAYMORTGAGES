import type { Metadata } from 'next';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import { PartnerRegisterForm } from '@/components/portal/PartnerForms';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Become a Mortgage Referral Partner'),
  description: fitDescription('One application for RERA agents, agencies and introducers without a RERA card: introduce buyers, follow each case and track referral payouts.'),
  alternates: { canonical: '/partners/register' }, openGraph: pageOg(fitTitle('Become a Mortgage Referral Partner'), fitDescription('One application for RERA agents, agencies and introducers without a RERA card: introduce buyers, follow each case and track referral payouts.'), '/partners/register'),
};

export default function Page() {
  return (
    <AppShell
      heading="Apply for a partner account"
      sub="One partner application for everyone who introduces buyers. RERA agents and agencies add their broker number; without a RERA card, leave it blank. We check your details and send your partner agreement; once approved you refer clients and follow each case online."
      title="Partner Hub"
      nav={HUB_NAV}
      active="/partners/register"
    >
      <div className="max-w-2xl">
        <PartnerRegisterForm />
      </div>
    </AppShell>
  );
}
