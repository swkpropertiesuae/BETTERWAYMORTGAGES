import type { Metadata } from 'next';
import { SculptedHeroEars } from '@/components/ui';
import PortalSignIn from '@/components/portal/PortalSignIn';
import { CLIENT_PORTAL_OG_IMAGE, fitDescription, fitTitle, pageOg, pageTwitter } from '@/lib/seo-meta';

const PORTAL_DESC = fitDescription(
  'Secure private client portal for Betterway Mortgages — upload documents once, track pre-approval and valuation milestones live, and message your adviser directly.',
);

export const metadata: Metadata = {
  title: fitTitle('Private Client Portal'),
  description: PORTAL_DESC,
  robots: { index: false, follow: false },
  openGraph: pageOg('Betterway Mortgages — Private Client Portal', PORTAL_DESC, '/portal', CLIENT_PORTAL_OG_IMAGE),
  twitter: pageTwitter('Betterway Mortgages — Private Client Portal', PORTAL_DESC, CLIENT_PORTAL_OG_IMAGE),
};

export default function PortalPage() {
  return (
    <section className="nxh-stage nxh-stage--inner -mt-[80px] max-sm:-mt-[68px]">
      <div className="nxh-card nxh-card--inner nxh-card--twilight bw-pagehero">
        <SculptedHeroEars />
        <div className="nxh-mist nxh-mist--inner" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-md py-14 lg:py-20">
          <div className="mb-6 text-center">
            <h1 className="!text-[clamp(1.75rem,3vw,2.25rem)] !text-white">Your mortgage application</h1>
            <p className="mt-2 text-[15px] text-white/85">Upload documents, follow each step and message your advisor.</p>
          </div>
          <PortalSignIn />
        </div>
      </div>
    </section>
  );
}
