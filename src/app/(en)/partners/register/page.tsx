import type { Metadata } from 'next';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import { PartnerRegisterForm } from '@/components/portal/PartnerForms';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Become a Mortgage Referral Partner'),
  description: fitDescription('RERA agents and affiliates without a RERA card: apply for a Betterway partner account to introduce buyers, follow each case and track referral payouts.'),
  alternates: { canonical: '/partners/register' }, openGraph: pageOg(fitTitle('Become a Mortgage Referral Partner'), fitDescription('RERA agents and affiliates without a RERA card: apply for a Betterway partner account to introduce buyers, follow each case and track referral payouts.'), '/partners/register'),
};

export default function Page() {
  return (
    <AppShell
      heading="Apply for a partner account"
      sub="Two ways to partner: as a RERA-registered agent or agency, or as an affiliate who introduces buyers without a RERA card. We check your details and send the matching agreement; once approved you refer clients and follow each case online."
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
