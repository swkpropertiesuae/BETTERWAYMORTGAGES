import type { Metadata } from 'next';
import AppShell, { PORTAL_NAV } from '@/components/AppShell';
import ClientDashboard from '@/components/portal/ClientDashboard';
import { fitTitle } from '@/lib/seo-meta';

export const metadata: Metadata = { title: fitTitle('My Application'), robots: { index: false, follow: false } };

export default function Page() {
  return (
    <AppShell live title="Client portal" heading="Your mortgage application" sub="Upload documents, follow each step and message your advisor." nav={PORTAL_NAV} active="/portal/dashboard">
      <ClientDashboard />
    </AppShell>
  );
}
