import type { Metadata } from 'next';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import { PartnerRegisterForm } from '@/components/portal/PartnerForms';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Become a Mortgage Referral Partner'),
  description: fitDescription('RERA-registered agents: apply for a Betterway partner account to refer buyers, follow each case and track your referral payouts.'),
  alternates: { canonical: '/partners/register' }, openGraph: pageOg(fitTitle('Become a Mortgage Referral Partner'), fitDescription('RERA-registered agents: apply for a Betterway partner account to refer buyers, follow each case and track your referral payouts.'), '/partners/register'),
};

export default function Page() {
  return (
    <AppShell
      heading="Apply for a partner account"
      sub="For RERA-registered agents and agencies. We check your details and send our introducer agreement; once approved you refer clients and follow each case online."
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
