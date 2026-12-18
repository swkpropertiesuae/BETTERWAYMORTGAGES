import type { Metadata } from 'next';
import { SculptedHeroEars } from '@/components/ui';
import { PartnerSignIn } from '@/components/portal/PartnerForms';
import { fitTitle } from '@/lib/seo-meta';
import { SITE } from '@/data/site';

export const metadata: Metadata = { title: fitTitle('Partner Sign-In'), robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="nxh-stage nxh-stage--inner -mt-[80px] max-sm:-mt-[68px]">
      <div className="nxh-card nxh-card--inner nxh-card--twilight bw-pagehero">
        <SculptedHeroEars />
        <div className="nxh-mist nxh-mist--inner" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-md py-14 lg:py-20">
          <div className="mb-6 text-center">
            <h1 className="!text-[clamp(1.75rem,3vw,2.25rem)] !text-white">Partner sign-in</h1>
            <p className="mt-2 text-[15px] text-white/85">Follow your referred clients and your payouts.</p>
          </div>
          <PartnerSignIn />
          <p className="mt-6 text-center text-[14px] text-white/80">
            Want marketing materials and mortgage tools too?{' '}
            <a href={SITE.hubUrl} className="font-semibold text-white underline underline-offset-4">Open the Partner Hub</a>
          </p>
        </div>
      </div>
    </section>
  );
}
