import type { Metadata } from 'next';
import { PageHero, Section, CtaBand, FaqList } from '@/components/ui';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Mortgage Broker vs Bank in Dubai'),
  description: fitDescription(
    'Should you use a Dubai mortgage broker or go direct to a UAE bank? Compare lender choice, rates, fees, paperwork and approval time side by side.',
  ),
  alternates: { canonical: '/why-betterway-vs-direct-bank' }, openGraph: pageOg(fitTitle('Mortgage Broker vs Bank in Dubai'), fitDescription(
    'Should you use a Dubai mortgage broker or go direct to a UAE bank? Compare lender choice, rates, fees, paperwork and approval time side by side.',
  ), '/why-betterway-vs-direct-bank'),
};

const ROWS: [string, string, string][] = [
  ['Lenders compared', 'Offers from up to 24 UAE banks, conventional and Islamic, on the same loan amount and term.', 'One bank’s own product range.'],
  ['Cost to you', 'No fee to apply. The lender pays the broker’s commission; we publish how on our How we get paid page.', 'No broker. Bank processing, valuation and life-insurance fees still apply.'],
  ['Rate negotiation', 'Written offers from several banks can be put side by side and used to ask for better terms.', 'You negotiate with one bank, usually against its published offer.'],
  ['Eligibility check', 'DBR (50% cap), LTV and credit checks before any bank sees your file, so a decline doesn’t sit on your record.', 'The bank assesses you during its own application.'],
  ['Paperwork', 'One document pack, reused for every bank, with pre-approval, valuation and transfer handled for you.', 'You collect and submit each bank’s documents yourself.'],
  ['Self-employed and non-resident', 'Matched to banks whose policies accept your income type or country.', 'Approval depends on that one bank’s policy.'],
  ['Final decision', 'The lender decides eligibility, valuation and pricing.', 'The lender decides eligibility, valuation and pricing.'],
];

const FAQS = [
  {
    q: 'Is a mortgage broker cheaper than going direct to a bank in Dubai?',
    a: 'Often, but not always. A broker can put written offers from several banks side by side; going direct, you see one bank’s pricing. Compare the full cost: the rate, its fixed period, the variable margin over EIBOR, processing and valuation fees, insurance and the early-settlement fee.',
  },
  {
    q: 'Do I pay Betterway a fee?',
    a: 'No. There is no fee to apply. The lender that funds your mortgage pays Betterway a commission from its own budget, and that commission does not change the rate the bank offers you.',
  },
  {
    q: 'When does going direct to my own bank make sense?',
    a: 'When your salary is already paid into that bank, its offer is competitive, and you are comfortable handling the paperwork and transfer yourself. Even then, a second written offer helps you check that the terms are fair.',
  },
  {
    q: 'Does using a broker affect my AECB credit score?',
    a: 'We check affordability and credit before applying and send your file only to banks likely to approve it. This avoids several declined applications on your record.',
  },
  {
    q: 'How long does mortgage pre-approval take in the UAE?',
    a: 'Usually a few working days once your documents are complete. Most UAE banks issue a pre-approval letter valid for about 60 days. After you choose a property, valuation, the final offer letter and transfer at the Dubai Land Department follow.',
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Broker vs bank', href: '/why-betterway-vs-direct-bank' }]}
        eyebrow="Your options"
        title="Mortgage broker or direct to a bank?"
        capsule="In Dubai you can apply directly to one bank or use a mortgage broker who compares many. A broker like Betterway costs you nothing to apply, checks your eligibility first, and puts written offers from up to 24 UAE banks side by side. The bank still makes the final lending decision."
      />
      <Section title="Broker vs direct bank: side by side." intro="The same loan amount and term, compared on the points that change what you pay and how fast you close.">
        <div className="overflow-x-auto bw-surface">
          <table className="table-bw min-w-[640px]">
            <thead>
              <tr>
                <th scope="col">Question</th>
                <th scope="col">Through Betterway</th>
                <th scope="col">Direct to one bank</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([a, b, c]) => (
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
      <Section tone="mist" title="How do you compare two mortgage offers?">
        <div className="max-w-3xl space-y-4 text-[15.5px] leading-relaxed text-slate">
          <p>Ask each bank for a written offer on the same property price, loan amount and term. Then compare:</p>
          <ul className="list-disc space-y-2 ps-5">
            <li><strong>Rate and fixed period:</strong> a 1-year fix and a 5-year fix are not like for like.</li>
            <li><strong>Margin after the fix:</strong> the spread over 3-month EIBOR sets what you pay for the rest of the loan.</li>
            <li><strong>Fees:</strong> processing (up to 1% of the loan), valuation, and the mortgage registration fee of 0.25% plus AED 290 at DLD.</li>
            <li><strong>Insurance:</strong> life and property cover, whether from the bank or your own policy.</li>
            <li><strong>Early-settlement fee:</strong> capped at 1% of the outstanding balance or AED 10,000, whichever is lower.</li>
          </ul>
        </div>
      </Section>
      <Section title="Common questions.">
        <div className="max-w-3xl">
          <FaqList faqs={FAQS} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
