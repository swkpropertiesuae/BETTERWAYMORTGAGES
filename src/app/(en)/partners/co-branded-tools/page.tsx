import type { Metadata } from 'next';
import AppShell, { HUB_NAV } from '@/components/AppShell';
import { CoBrandLink } from '@/components/AppClient';
import { fitTitle } from '@/lib/seo-meta';

export const metadata: Metadata = { title: fitTitle('Shareable Buyer Calculator Links'), robots: { index: false, follow: false } };

export default function Page() {
  return (
    <AppShell heading="Shareable buyer calculator link" sub="Generate a direct link to the statutory UAE mortgage and closing-cost calculator for your buyers. Referral attribution applies only where a written introducer agreement has been executed." title="Partner Hub" nav={HUB_NAV} active="/partners/co-branded-tools">
      <CoBrandLink />
    </AppShell>
  );
}
