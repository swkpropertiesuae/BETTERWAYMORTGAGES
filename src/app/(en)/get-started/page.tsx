import { Suspense } from 'react';
import type { Metadata } from 'next';
import PreApprovalWizard from '@/components/ecosystem/PreApprovalWizard';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Start Your UAE Mortgage Readiness Check | Betterway Mortgages'),
  description:
    fitDescription('Interactive 6-step Dubai & UAE mortgage eligibility wizard. Check your CBUAE 50% DBR headroom, itemised 4% DLD closing costs, and 24-bank comparison blueprint.'),
  alternates: { canonical: '/get-started' }, openGraph: pageOg(fitTitle('Start Your UAE Mortgage Readiness Check | Betterway Mortgages'), fitDescription('Interactive 6-step Dubai & UAE mortgage eligibility wizard. Check your CBUAE 50% DBR headroom, itemised 4% DLD closing costs, and 24-bank comparison blueprint.'), '/get-started'),
};

export default function GetStartedPage() {
  return (
    // The form reads the address bar, so it renders in the browser. The heading is sent with the page.
    <Suspense
      fallback={
        <div className="min-h-screen">
          <section className="bw-pagehero">
            <div className="bw-ph-main wrap py-10 lg:py-12">
              <h1 className="max-w-3xl">Free 60-second eligibility check</h1>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-[#4a5568]">
                Six short steps. Your answers build a CBUAE and 24-bank mortgage dossier. No credit check, no commitment.
              </p>
            </div>
          </section>
        </div>
      }
    >
      <PreApprovalWizard />
    </Suspense>
  );
}
