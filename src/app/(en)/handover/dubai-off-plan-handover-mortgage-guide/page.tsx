import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, Facts, FaqList, CtaBand } from '@/components/ui';
import Calculator from '@/components/calc/Calculator';
import { aedN, near } from '@/components/AreaPrices';
import { HandoverTable, RecordSource } from '@/components/ProjectRecords';
import { TERM_YEARS } from '@/lib/area-costs';
import { ILLUSTRATIVE_RATE } from '@/lib/math';
import { handoverCost, projectRows } from '@/lib/project-records';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

const path = '/handover/dubai-off-plan-handover-mortgage-guide';
const title = fitTitle('Off-Plan Handover Mortgage in Dubai: How It Works');
const description = fitDescription('How to pay the last part of an off-plan home with a mortgage: what a bank can lend before and after completion, the fees left, the steps and when to start.');
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: pageOg(title, description, path) };

// The worked example is the project in the middle of our price list.
const priced = projectRows().filter((r) => r.typical);
const example = priced[priced.length >> 1];
const price = example.typical!.price;
const half = handoverCost(price, 50);

const STEPS = [
  ['Check the building', '90 days before', 'Ask which banks accept your exact building. Each bank keeps its own list.'],
  ['Get pre-approved', '60 to 90 days before', 'Send income papers and your credit report. A pre-approval lasts 60 to 90 days.'],
  ['Valuation', 'After the completion notice', 'The bank sends a valuer. Most banks lend on the lower of the price and the valuation.'],
  ['Sign the final offer', 'After the valuation', 'The developer confirms the balance and that nothing else is owed.'],
  ['Pay and register', 'On the day', 'The bank pays the developer, and the title deed and mortgage are registered in your name.'],
] as const;

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Off-plan handover', href: '/handover' },
          { name: 'Handover guide', href: path },
        ]}
        eyebrow="Guide"
        title="Off-plan handover mortgage: how to finance the last payment"
        capsule={`While a home is being built, a bank can lend up to 50% of its value. Once it is complete, an expat resident can borrow up to 80% on a first home up to AED 5M, and a UAE national up to 85%. So most buyers pay the developer’s instalments from savings and take the mortgage for the last payment. On a home at ${aedN(price)} with half still owed, that is a loan of ${near(half.loan)}, about ${near(half.monthly)} a month.`}
      />

      <Section title="What a bank can lend">
        <Facts
          facts={[
            ['While being built', 'Up to 50%'],
            ['Finished first home, expat resident', '80% to AED 5M, 70% above'],
            ['Finished first home, UAE national', '85% to AED 5M, 75% above'],
            ['Second home', 'Up to 60%, nationals 65%'],
            ['Living abroad', 'Set by each bank'],
            ['4% Land Department fee', 'Not paid again at handover'],
          ]}
        />
      </Section>

      <Section
        tone="mist"
        title="What is left to pay, by payment plan"
        intro={`On a home at ${aedN(price)}, the typical price in ${example.typical!.record.name}.`}
      >
        <HandoverTable price={price} />
        <p className="mt-5 max-w-4xl text-[13px] leading-relaxed text-[#4a5568]">
          Our own sums: the whole last payment as a mortgage over {TERM_YEARS} years at a {ILLUSTRATIVE_RATE}% example rate, for an expat resident’s first home. Income is never shown below AED 15,000 a month, where most banks start. Fees are the title deed, mortgage registration, trustee office and valuation, without the developer’s own handover charges.{' '}
          <Link href="/handover" className="font-medium text-[#0e6954] underline underline-offset-2">Find your own project</Link>.
        </p>
        <RecordSource records={[example.typical!.record]} />
      </Section>

      <Section title="Five steps, and when each one happens">
        <ol className="grid gap-4 md:grid-cols-5">
          {STEPS.map(([name, when, what], i) => (
            <li key={name} className="card">
              <span className="eyebrow">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-navy">{name}</h3>
              <p className="mt-1 text-sm font-medium text-[#0e6954]">{when}</p>
              <p className="mt-3 text-[15px] text-[#4a5568]">{what}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="mist" title="Work out your own last payment">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="handover-equity-release" />
        </div>
      </Section>

      <Section title="Handover questions">
        <div className="max-w-3xl">
          <FaqList
            faqs={[
              {
                q: 'What if my building is not on a bank’s list?',
                a: 'Try other banks. Each one keeps its own list of developers and buildings, often called the approved project list, and the lists differ and change. Check before the completion notice arrives, because the developer’s payment deadline will not wait.',
              },
              {
                q: 'What if the bank values the home below my contract price?',
                a: 'Most banks lend on the lower figure, so you may have to add cash. If only part of the price is still owed, there is often room: a loan for half the price stays within an 80% limit even when the valuation comes in lower.',
              },
              {
                q: 'Can I borrow more than the last payment?',
                a: 'A few banks lend against the valuation at handover, so you can take money out on top of the last payment. Others stop at the original price or the balance owed. Either way your debts must stay within 50% of your income.',
              },
              {
                q: 'What if my payment plan continues after handover?',
                a: 'You can keep paying the developer’s instalments, or settle the balance with a mortgage once the title deed can be issued.',
              },
            ]}
          />
        </div>
      </Section>
      <CtaBand title="Is your handover coming up?" body="Start 60 to 90 days before the completion notice. We check which banks accept your building and what they would lend you." />
    </>
  );
}
