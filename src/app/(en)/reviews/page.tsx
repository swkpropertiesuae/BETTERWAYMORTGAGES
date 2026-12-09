import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, CtaBand, FaqList, aed } from '@/components/ui';
import { Filter } from '@/components/client';
import { buyoutSavings, borrowingPower, cashToClose } from '@/lib/math';
import ReviewsMarquee from '@/components/ReviewsMarquee';
import { GOOGLE_REVIEWS_URL } from '@/data/reviews';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Client Reviews & Worked UAE Mortgage Scenarios'),
  description: fitDescription('Illustrative UAE mortgage planning scenarios applying statutory CBUAE 50% DBR, LTV and early-settlement rules.'),
  alternates: { canonical: '/reviews' }, openGraph: pageOg(fitTitle('Client Reviews & Worked UAE Mortgage Scenarios'), fitDescription('Illustrative UAE mortgage planning scenarios applying statutory CBUAE 50% DBR, LTV and early-settlement rules.'), '/reviews'),
};

const bo = buyoutSavings({ balance: 1_500_000, currentRate: 6.0, newRate: 4.25, yearsLeft: 20 });
const purchase = cashToClose({ price: 2_000_000, downPct: 20 });
const cards = borrowingPower({ salary: 38_000, existingEmis: 0, cardLimits: 120_000, years: 25 });
const noCards = borrowingPower({ salary: 38_000, existingEmis: 0, cardLimits: 0, years: 25 });

const CASES = [
  {
    tags: ['Buyout'],
    title: 'Evaluating a refinance under the statutory exit-fee cap',
    body: `Illustrative calculation on an AED 1.5M balance with 20 years remaining: moving from an assumed 6.00% variable rate to an assumed 4.25% rate lowers monthly repayments by ${aed(bo.monthly)}/mo against ${aed(bo.switchCost)} in statutory exit and registration allowances.`,
    href: '/calculators/buyout-refinance-savings',
  },
  {
    tags: ['Resident'],
    title: 'Statutory cash-to-close on an AED 2.0M Dubai purchase',
    body: `At the CBUAE 80% first-home LTV cap (20% deposit of ${aed(purchase.down)}), adding the 4% DLD transfer fee, mortgage registration, trustee, valuation and agency commission brings estimated cash to close to ${aed(purchase.total)}.`,
    href: '/calculators/mortgage-calculator',
  },
  {
    tags: ['Resident'],
    title: 'How unused credit card limits affect 50% DBR',
    body: `Under the 50% CBUAE DBR rule on an illustrative AED 38,000 monthly salary, AED 120,000 in credit card limits (assessed at 5%) reduces modelled borrowing capacity from ${aed(noCards.maxLoan)} to ${aed(cards.maxLoan)}.`,
    href: '/calculators/dbr-borrowing-power',
  },
  {
    tags: ['Self-employed'],
    title: 'Preparing mainland or freezone business accounts',
    body: 'Self-employed applicants typically prepare a valid trade licence, MOA, 2 years of audited financial statements and 12 months of corporate bank statements so lenders can assess sustainable business income.',
    href: '/mortgages/self-employed',
  },
  {
    tags: ['Handover'],
    title: 'Transitioning from 50% off-plan LTV to completion LTV',
    body: 'CBUAE caps under-construction borrowing at 50% LTV, shifting to completed-property LTV limits (up to 80% for expat residents) once the tower is on a lender’s Approved Project List and open for valuation.',
    href: '/handover/dubai-off-plan-handover-mortgage-guide',
  },
  {
    tags: ['Non-resident', 'Golden Visa'],
    title: 'Coordinating overseas documentation & AED 2M threshold',
    body: 'Overseas buyers prepare home-country tax filings, bank statements and credit bureau reports for lender underwriting, while separately verifying DLD and ICP/GDRFA Golden Visa rules on properties valued at AED 2,000,000 or above.',
    href: '/mortgages/golden-visa-mortgage',
  },
];

const SUMMARY: [string, string, string][] = [
  ['Refinance (buyout)', 'AED 1.5M balance, 20 years left, 6.00% → 4.25%', `${aed(bo.monthly)} a month lower, against ${aed(bo.switchCost)} switching costs`],
  ['First home purchase', 'AED 2.0M price, 20% deposit, 4% DLD fee', `${aed(purchase.total)} estimated cash to close`],
  ['Credit card limits and DBR', 'AED 38,000 salary, AED 120,000 card limits', `Maximum loan falls from ${aed(noCards.maxLoan)} to ${aed(cards.maxLoan)}`],
  ['Self-employed', 'Trade licence, MOA, 2 years audited accounts', '12 months of company bank statements also needed'],
  ['Off-plan to handover', 'Under-construction property', '50% LTV before completion, up to 80% for expat residents after'],
  ['Golden Visa buyer', 'Overseas income and documents', 'Property value of AED 2,000,000 or more'],
];

const FAQS = [
  {
    q: 'How much cash do I need to buy a AED 2 million home in Dubai?',
    a: `With a 20% deposit, the 4% DLD transfer fee, mortgage registration, trustee, valuation and agency fees, the estimate in our example is ${aed(purchase.total)}. Use the mortgage calculator for your own price.`,
  },
  {
    q: 'Do unused credit card limits reduce how much I can borrow?',
    a: 'Yes. UAE banks count about 5% of each card limit as a monthly debt, even if the balance is zero, so it uses up part of the 50% debt burden ratio. Closing cards you do not need before applying can raise your borrowing limit.',
  },
  {
    q: 'Are these real client cases?',
    a: 'The six examples are illustrations built from the Central Bank’s rules and stated assumptions. Real client feedback is in the Google reviews above.',
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Reviews', href: '/reviews' }]}
        eyebrow="Scenarios & reviews"
        title="Worked statutory mortgage scenarios"
        capsule="Client reviews from Google, plus six worked UAE mortgage examples showing how the Central Bank’s 50% debt burden ratio, loan-to-value caps and the 4% Dubai Land Department fee shape what you can borrow and what you pay. The examples are illustrations with stated assumptions, not guaranteed lending outcomes."
      />
      <Section title="What our clients say">
        <ReviewsMarquee />
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="btn btn-primary mt-8">
          Read our reviews on Google
        </a>
      </Section>
      <Section title="The six examples at a glance">
        <div className="overflow-x-auto bw-surface">
          <table className="table-bw min-w-[560px]">
            <thead>
              <tr>
                <th scope="col">Scenario</th>
                <th scope="col">Assumptions</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {SUMMARY.map(([a, b, c]) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  <td>{b}</td>
                  <td>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section tone="mist" title="Worked rulebook scenarios by profile">
        <Filter
          tags={['Resident', 'Non-resident', 'Self-employed', 'Handover', 'Buyout', 'Golden Visa']}
          items={CASES.map((c) => ({
            tags: c.tags,
            node: (
              <Link key={c.title} href={c.href} className="card">
                <span className="flex gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="mt-3 block font-display text-lg font-semibold text-navy">{c.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-slate">{c.body}</span>
              </Link>
            ),
          }))}
        />
      </Section>
      <Section title="Common questions">
        <div className="max-w-3xl">
          <FaqList faqs={FAQS} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
