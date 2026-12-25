import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, FaqList, CtaBand, LinkGrid } from '@/components/ui';
import { BankCard, MarketCard, Points, publishedRows, TermSheet, TermSources } from '@/components/BankTerms';
import RateTable from '@/components/RateTable';
import { RateRequestCard } from '@/components/portal/RequestForms';
import { BANKS, type Bank } from '@/data/banks';
import type { BankTerms } from '@/data/bank-terms';
import { COMPARISONS } from '@/data/compare';
import type { Faq } from '@/data/products';
import { bankOf, CHECKED, costPlace, LABELS, noTerms, PUBLISHED, similar, termsOf } from '@/lib/bank-terms';
import { longDate } from '@/lib/area-costs';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => BANKS.map((b) => ({ bank: b.slug }));
const find = (s: string) => BANKS.find((b) => b.slug === s);

const KIND: Record<Bank['type'], string> = { Dual: 'Conventional and Islamic', Islamic: 'Islamic', Conventional: 'Conventional' };

/** Citi lists no home loan and Amlak may not take new ones, so their pages do not promise an offer from them. */
const offers = (b: Bank) => !noTerms(b.key) || noTerms(b.key).why === 'closed';
const headingOf = (b: Bank) => (termsOf(b.key) ? 'who can apply and what it costs' : noTerms(b.key).why === 'no-loan' ? 'which banks to ask instead' : 'what to ask before you apply');

/** The opening lines for a lender with no terms to show. */
function withoutTerms(b: Bank) {
  switch (noTerms(b.key).why) {
    case 'no-loan':
      return `We found no home loan on ${b.name}’s website or in its schedule of fees when we checked on ${longDate(CHECKED)}. If you bank with ${b.short}, start with the lenders below, which publish their terms.`;
    case 'no-figures':
      return `${b.name} is a finance company licensed by the Central Bank, not a bank. Its website describes Islamic home finance but gives no income, fee or limit. Ask first whether it is taking new applications.`;
    default:
      return `We have not confirmed ${b.name}’s current income, fees and limits, so we show none here. These are the answers ${PUBLISHED.banks} other banks publish, so you can judge the one you get.`;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ bank: string }> }): Promise<Metadata> {
  const b = find((await params).bank);
  if (!b) return {};
  const t = termsOf(b.key);
  const title = fitTitle(t ? `${b.name} Mortgage: Salary, Fees and Who Can Apply` : noTerms(b.key).why !== 'no-loan' ? `${b.name} Mortgage: What to Ask Before You Apply` : `${b.name} Mortgage: Which Banks to Ask Instead`);
  const description = fitDescription(t ? t.summary : withoutTerms(b));
  return {
    title,
    description,
    alternates: { canonical: `/rates/${b.slug}`, languages: hreflang(`/rates/${b.slug}`, { 'ar-AE': `/ar/rates/${b.slug}` }) },
    openGraph: pageOg(title, description, `/rates/${b.slug}`),
  };
}

function questions(b: Bank, t: BankTerms): Faq[] {
  return [
    { q: `What do I need to earn to get a mortgage from ${b.name}?`, a: t.who },
    { q: `Does ${b.short} lend to buyers who live outside the UAE?`, a: t.abroadNote },
    { q: `Can I buy an off-plan home with ${b.short}?`, a: t.offPlanNote },
    { q: `What does ${b.short} charge to set up a mortgage?`, a: t.cost },
    { q: `Can I pay back a ${b.short} mortgage early?`, a: t.early },
    ...(t.cover ? [{ q: `What insurance does ${b.short} ask for?`, a: t.cover }] : []),
  ];
}

export default async function Page({ params }: { params: Promise<{ bank: string }> }) {
  const b = find((await params).bank);
  if (!b) notFound();
  const t = termsOf(b.key);
  const beside = similar(b.key);
  const pairs = COMPARISONS.filter((c) => c.a === b.key || c.b === b.key);
  const table = t && !t.apart ? [b, ...beside.map(bankOf)] : beside.map(bankOf);
  const place = t && !t.apart ? costPlace(t) : null;

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Banks', href: '/rates' },
          { name: b.name, href: `/rates/${b.slug}` },
        ]}
        eyebrow={`${KIND[b.type]} · ${b.hq}`}
        title={`${b.name} mortgage: ${headingOf(b)}`}
        capsule={t ? t.summary : withoutTerms(b)}
        aside={t ? <BankCard terms={t} /> : <MarketCard bank={b} />}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#rate-request" className="btn btn-primary">
            {offers(b) ? `Get my ${b.short} offer` : 'Get my offers'}
          </a>
          <Link href="/contact" className="btn btn-ghost">
            Talk to an adviser
          </Link>
        </div>
      </PageHero>

      {t ? (
        <>
          <Section title={`${b.short}’s terms`}>
            <TermSheet terms={t} />
            <TermSources terms={[t]} />
          </Section>
          <Section tone="mist" title={`What stands out about ${b.short}`}>
            <Points points={t.notes} />
          </Section>
        </>
      ) : (
        <Section title={noTerms(b.key).why === 'no-loan' ? 'What to ask any bank' : `What to ask ${b.short}`} intro="Ask for each answer in writing, with the date.">
          <Points
            points={[
              ['The income it needs', `${published('income')} a month is where the other banks start. Ask whether it changes if your salary moves to the bank.`],
              ['Every fee on your loan', `The set-up fee and valuation cost ${published('cost')} on an AED 1.5 million loan. Ask whether VAT is included.`],
              ['Paying back early', `Closing the loan early costs 1%, up to AED 10,000 plus VAT, by Central Bank rule. Ask how much extra you can pay each year for free: some banks allow ${PUBLISHED.extra[0]}% to ${PUBLISHED.extra[1]}%.`],
              ['The rate after the fixed years', 'Ask which EIBOR it follows, the margin the bank adds and the lowest rate the contract allows.'],
              ['Your age at the last payment', 'Most banks stop at 70, and some at 65 for employees. A lower limit shortens the loan and raises the payment.'],
              ['Your own life insurance', 'Some banks accept a policy you already have. Ask before you pay for theirs.'],
            ]}
          />
          <p className="bw-note mt-6">
            Check the lender’s own page too: <a href={noTerms(b.key).site} rel="noopener" className="underline underline-offset-2 hover:text-teal">{b.name}</a>. If you have a current document from {b.short}, send it to us and we will read it with you.
          </p>
        </Section>
      )}

      <Section title={t && !t.apart ? `${b.short} beside other banks` : 'Banks that publish their terms'} intro={place ?? undefined}>
        <RateTable banks={table} current={b.key} />
      </Section>

      <Section tone="mist" title={offers(b) ? `Get ${b.short}’s offer, and the ones to beat` : 'Get your own offers'} intro={`A bank’s rate depends on your income, your deposit and the home, so the public one is rarely yours. ${offers(b) ? 'We ask for your offer in writing and set it beside the others.' : 'One application, and we bring back the offers that fit you.'} The bank pays us; you pay nothing.`}>
        <div className="max-w-3xl">
          <RateRequestCard bank={offers(b) ? b.name : undefined} />
        </div>
      </Section>

      {t && (
        <Section title={`${b.short} mortgage questions`}>
          <div className="max-w-3xl">
            <FaqList faqs={questions(b, t)} />
          </div>
        </Section>
      )}

      <Section tone="mist" title="Compare before you choose">
        <LinkGrid
          links={[
            ...pairs.map((c) => ({ title: c.title.replace(/ Guide$/, ''), href: `/rates/compare/${c.slug}` })),
            { title: 'All banks side by side', href: '/rates' },
            { title: 'What happens after the fixed years', href: '/rates/uae-mortgage-rates-eibor-revert-bible' },
            { title: 'What you can borrow on your income', href: '/calculators/dbr-borrowing-power' },
          ]}
        />
      </Section>
      <CtaBand />
    </>
  );
}

/** "AED 10,000 to 15,000", as the header card writes it. */
const published = (term: keyof typeof LABELS.en) => publishedRows().find(([k]) => k === term)![1];
