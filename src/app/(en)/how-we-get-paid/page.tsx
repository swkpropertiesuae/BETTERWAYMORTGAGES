import type { Metadata } from 'next';
import { CtaBand, FaqList, PageHero, Section } from '@/components/ui';
import { BENCH, LICENCE, SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'How We Get Paid — Mortgage Broker Fees in Dubai Explained',
  description:
    'Betterway does not charge you an advisory fee. The bank you choose pays our commission when your mortgage completes. Here is exactly how that works, and how we keep it from steering advice.',
  alternates: { canonical: '/how-we-get-paid', languages: { 'en-AE': '/how-we-get-paid', 'ar-AE': '/ar/how-we-get-paid' } },
};

const STEPS: [string, string][] = [
  ['You pay us nothing for advice', 'No consultation fee, no file-opening fee, no success fee. That holds whether you buy, refinance or walk away.'],
  ['The bank pays us at completion', 'When your mortgage is disbursed, the lender pays us a commission under our broker agreement with them. If the deal never completes, we are not paid.'],
  ['Bank fees are still bank fees', 'Processing, valuation and Land Department charges belong to the bank and the government, not to us. We list each one for you before you apply.'],
];

const FAQS = [
  {
    q: 'Do mortgage brokers in Dubai charge a fee?',
    a: 'Some do, especially for complex or non-resident cases. We do not charge clients an advisory fee. Our income comes from the lending bank once your mortgage completes.',
  },
  {
    q: 'Does the bank’s commission make my mortgage more expensive?',
    a: 'The commission is paid by the bank from its own budget. It is not added to your loan or shown as a charge on your offer letter. Every fee you pay is listed in the bank’s written offer, and we go through it with you line by line.',
  },
  {
    q: 'Do some banks pay you more than others?',
    a: 'Commission levels differ a little between banks. That is why every comparison we send ranks offers on your total cost over the fixed period and after it, not on what we earn. Ask us what we earn from any offer and we will tell you.',
  },
  {
    q: 'Is there ever a case where I would pay you?',
    a: 'If a case ever needed a paid service, you would see the amount in writing and agree to it before any work starts. Nothing is charged by surprise.',
  },
  {
    q: 'Who regulates you?',
    a: `${SITE.legalName} holds a Dubai Department of Economy and Tourism licence for the activity “${LICENCE.activity}”, licence no. ${LICENCE.number}. Lending decisions are made by the banks, which are regulated by the Central Bank of the UAE.`,
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'How we get paid', href: '/how-we-get-paid' }]}
        eyebrow="Transparency"
        aside={false}
        title="How we get paid: the bank pays us, you don’t"
        capsule="You should know how your adviser earns a living before you take their advice. Ours is simple: the lender you choose pays us a commission when your mortgage completes. You pay no advisory fee."
        updated={false}
      />

      <Section title="Three things to know" tone="mist">
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map(([h, p], i) => (
            <li key={h} className="rounded-[16px] border border-[#e3e7ee] bg-white p-6">
              <span className="num text-sm font-semibold text-[#0e6954]">0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#070e1a]">{h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">{p}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="How we stop commission from steering advice">
        <div className="prose-bw max-w-3xl">
          <p>
            A broker paid by banks has an obvious temptation: push the bank that pays best. We take that off the table
            in three ways.
          </p>
          <p>
            <strong>We compare across the whole panel.</strong> Your file is checked against all {BENCH.bankCount} banks
            we work with, conventional and Islamic, and we show you the ones that will actually lend on your profile.
          </p>
          <p>
            <strong>We rank on your cost.</strong> Every comparison shows the fixed rate, the rate it reverts to, the
            floor, the fees and the early-settlement terms, so you can see the cost of the loan after the teaser period
            ends.
          </p>
          <p>
            <strong>You can ask what we earn.</strong> On any offer, at any stage. It is a fair question and you will get
            a straight answer.
          </p>
        </div>
      </Section>

      <Section title="Questions people ask us" tone="mist">
        <div className="max-w-3xl">
          <FaqList faqs={FAQS} />
        </div>
      </Section>

      <CtaBand title="Talk to an adviser, free." body={`No fee, no obligation. ${SITE.responsePromise}.`} />
    </>
  );
}
