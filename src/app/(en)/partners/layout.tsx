import type { Metadata } from 'next';
import { PARTNER_HUB_OG_IMAGE, fitDescription, pageOg, pageTwitter } from '@/lib/seo-meta';

const PARTNER_DESC = fitDescription(
  'BetterHub B2B mortgage partner portal for UAE real estate agents & introducers — refer buyers, follow milestones live, and track payouts.',
);

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  description: PARTNER_DESC,
  openGraph: pageOg('BetterHub — Betterway Mortgages Partner Portal', PARTNER_DESC, '/partners', PARTNER_HUB_OG_IMAGE),
  twitter: pageTwitter('BetterHub — Betterway Mortgages Partner Portal', PARTNER_DESC, PARTNER_HUB_OG_IMAGE),
};

export default function L({ children }: { children: React.ReactNode }) {
  return children;
}
