import type { Metadata } from 'next';
import { PageHero, Section, CtaBand, FaqList, Disclosure } from '@/components/ui';
import { AfterFixedTable } from '@/components/BankTerms';
import { CHECKED } from '@/lib/bank-terms';
import { longDate } from '@/lib/area-costs';
import Calculator from '@/components/calc/Calculator';
import { CostBars } from '@/components/Charts';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

const TITLE = fitTitle('After the Fixed Rate Ends: EIBOR, Margin and Lowest Rate');
const ABOUT = fitDescription('What happens to a UAE mortgage when the fixed years end: which EIBOR each bank follows, how the margin works and what the lowest rate in the contract means.');
export const metadata: Metadata = {
  title: TITLE,
  description: ABOUT,
  alternates: { canonical: '/rates/uae-mortgage-rates-eibor-revert-bible' }, openGraph: pageOg(TITLE, ABOUT, '/rates/uae-mortgage-rates-eibor-revert-bible'),
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Banks', href: '/rates' },
          { name: 'After the fixed years', href: '/rates/uae-mortgage-rates-eibor-revert-bible' },
        ]}
        eyebrow="Rates explained"
        title="After the fixed years: what your rate follows"
        capsule="Most UAE mortgages fix the rate for one to five years. After that it is EIBOR, a rate the Central Bank publishes every working day, plus a margin that stays the same for the life of the loan. Many contracts also set a lowest rate, so your payment stops falling even if EIBOR drops."
      >
        <Disclosure dark />
      </PageHero>

      <Section title="What each bank follows" intro="From the banks’ own documents. We show no rates, only the rules behind them.">
        <AfterFixedTable />
        <p className="bw-note mt-4">Read on {longDate(CHECKED)}. “Not published” means the bank’s document does not say, not that the answer is no. Each bank’s page lists the documents we used.</p>
      </Section>

      <Section
        id="margin-sensitivity"
        tone="mist"
        title="Why the margin matters as much as the first rate"
        intro="Two offers can start almost the same and end far apart. The margin decides what you pay once the fixed years are over."
      >
        <div className="card">
          <p className="mb-4 font-display text-lg font-semibold text-navy">
            Example: five years of interest at different margins, on an AED 1.5 million loan
          </p>
          <CostBars limit={5} />
        </div>
      </Section>

      <Section title="Test your written bank offer">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="fixed-to-revert-analyzer" />
        </div>
      </Section>

      <Section tone="mist" title="Three lines to find in your offer letter">
        <div className="max-w-3xl">
          <FaqList
            faqs={[
              {
                q: 'What is the margin after the fixed years?',
                a: 'What the bank adds to EIBOR once your fixed years end. Most banks in the table above follow 3-month EIBOR; ADIB follows 1-month. The margin is written in your final offer letter and stays the same for the rest of the loan.',
              },
              {
                q: 'What is the lowest rate, or floor?',
                a: 'A limit in the contract that your rate cannot fall below. If EIBOR drops a long way, your payment stops falling at that point. ADIB, Dubai Islamic Bank, FAB, Mashreq, National Bank of Fujairah, RAKBANK and Ajman Bank all mention one in their documents.',
              },
              {
                q: 'Why do we not publish each bank’s rate?',
                a: 'Because the public rate is rarely the one you are offered. Banks change it with your salary, employer, residency, the home and the month. Only a written final offer letter confirms your rate and fees, and we get yours in writing from more than one bank.',
              },
            ]}
          />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
