import type { Metadata } from 'next';
import { CLIENT_PORTAL_OG_IMAGE, fitDescription, pageOg, pageTwitter } from '@/lib/seo-meta';

const PORTAL_TITLE = 'Betterway Mortgages — Private Client Portal';
const PORTAL_DESC = fitDescription(
  'Secure private client portal for Betterway Mortgages — upload documents once, track pre-approval and valuation milestones live, and message your adviser directly.',
);

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  description: PORTAL_DESC,
  openGraph: pageOg(PORTAL_TITLE, PORTAL_DESC, '/portal', CLIENT_PORTAL_OG_IMAGE),
  twitter: pageTwitter(PORTAL_TITLE, PORTAL_DESC, CLIENT_PORTAL_OG_IMAGE),
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
