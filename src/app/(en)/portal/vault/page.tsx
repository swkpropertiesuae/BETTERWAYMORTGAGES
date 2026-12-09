import type { Metadata } from 'next';
import AppShell, { PORTAL_NAV } from '@/components/AppShell';
import { VaultMatrix } from '@/components/AppClient';
import { fitTitle } from '@/lib/seo-meta';

export const metadata: Metadata = { title: fitTitle('Standard UAE Mortgage Document Checklist'), robots: { index: false, follow: false } };

export default function Page() {
  return (
    <AppShell heading="Standard UAE underwriting document checklist" sub="Select your applicant profile below to view the core documents UAE banks request during pre-approval. Do not upload personal documents through this website." title="Transaction guide" nav={PORTAL_NAV} active="/portal/vault">
      <VaultMatrix />
    </AppShell>
  );
}
