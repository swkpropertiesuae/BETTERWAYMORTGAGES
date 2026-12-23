import type { Metadata } from 'next';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import HubCard from '@/components/HubCard';
import { HUB } from '@/data/hub-links';
import { PARTNER_HUB_OG_IMAGE, fitTitle, fitDescription, pageOg, pageTwitter } from '@/lib/seo-meta';

const REG_TITLE = fitTitle('Become a Mortgage Referral Partner');
const REG_DESC = fitDescription('One application for RERA agents, agencies and introducers without a RERA card: introduce buyers, follow each case and track referral payouts.');

export const metadata: Metadata = {
  title: REG_TITLE,
  description: REG_DESC,
  alternates: { canonical: '/partners/register' },
  openGraph: pageOg(REG_TITLE, REG_DESC, '/partners/register', PARTNER_HUB_OG_IMAGE),
  twitter: pageTwitter(REG_TITLE, REG_DESC, PARTNER_HUB_OG_IMAGE),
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
        <HubCard
          title="Apply in the Betterway Hub"
          body="It takes about three minutes. We check your details and send your partner agreement. After approval you add clients, follow each case and see your payouts in the same place."
          apply={{ href: HUB.partnerApply, label: 'Become a partner' }}
          signIn={{ href: HUB.partnerSignIn, label: 'Partner sign-in' }}
        />
      </div>
    </AppShell>
  );
}
