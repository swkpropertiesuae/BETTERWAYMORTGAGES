import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, LinkGrid, CtaBand, FaqList } from '@/components/ui';
import { FigurePanel, FigureTable } from '@/components/MortgageFigures';
import { productBy, type Faq } from '@/data/products';
import { COUNTRIES } from '@/data/countries';
import { purchase, type FigureRow } from '@/lib/mortgage-figures';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

const TITLE = 'UAE Mortgages: How Much You Can Borrow and the Cash You Need';
const CAPSULE = 'How much a bank can lend you in the UAE depends on who you are and what you buy: 80% of a first home for expats, 85% for UAE nationals, 60% to 65% for a second home and 50% while a home is being built. Find your case below.';

export const metadata: Metadata = {
  title: fitTitle(TITLE),
  description: fitDescription(CAPSULE),
  alternates: { canonical: '/mortgages' },
  openGraph: pageOg(fitTitle(TITLE), fitDescription(CAPSULE), '/mortgages'),
};

const PRICE = 1_500_000;
const aed = (n: number, step = 100) => `AED ${(Math.round(n / step) * step).toLocaleString('en-US')}`;
const row = (name: string, slug: string, share: number): FigureRow => {
  const p = purchase(PRICE, share);
  return { name, href: `/mortgages/${slug}`, cells: [`Up to ${share}%`, aed(p.down), aed(p.total), aed(p.monthly, 10)] };
};
const ROWS = [
  row('UAE national, first home', 'uae-nationals', 85),
  row('Expat living here, first home', 'uae-residents', 80),
  row('UAE national, second home', 'second-home-investment', 65),
  row('Living abroad, highest published share', 'non-resident-dubai', 65),
  row('Expat living here, second home', 'second-home-investment', 60),
  row('Off-plan, while it is being built', 'under-construction-off-plan', 50),
];

const GROUPS: { title: string; intro: string; slugs: string[] }[] = [
  { title: 'Who is buying', intro: 'The rules change with your passport, where you live and how you earn.', slugs: ['uae-residents', 'uae-nationals', 'gcc-nationals', 'non-resident-dubai', 'self-employed', 'golden-visa-mortgage'] },
  { title: 'What you are buying', intro: 'Land, an unfinished tower and a second home each have their own limits.', slugs: ['under-construction-off-plan', 'second-home-investment', 'land-plot-construction', 'mega-loans-luxury-villas', 'islamic-home-finance'] },
  { title: 'You already have a mortgage', intro: 'Move it, release cash from it, or tidy up several.', slugs: ['mortgage-buyout-refinance', 'equity-release', 'portfolio-consolidation'] },
];

const FAQS: Faq[] = [
  { q: 'How much can I borrow on my salary?', a: 'All your monthly debts together can take half of your income, and the loan can reach seven times your yearly income, or eight for UAE nationals. Banks test the payment at a higher rate than you pay, so the real figure is lower.' },
  { q: 'What does it cost to buy a home in Dubai?', a: `Plan for about 7% of the price on top of the deposit: 4% to the Land Department, 2% plus VAT to the agent, then registration, the trustee office and a valuation. On an AED 1.5 million home that is ${aed(purchase(PRICE, 80).fees)}.` },
  { q: 'Does Betterway charge me for a mortgage?', a: 'No. The bank pays us when your loan is paid out, so our help costs you nothing.' },
];

export default function Page() {
  const p = purchase(PRICE, 80);
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Mortgages', href: '/mortgages' }]}
        eyebrow="Mortgages"
        title="Mortgages in the UAE: how much you can borrow and what you pay"
        capsule={CAPSULE}
        aside={
          <FigurePanel
            card={{
              label: 'Cash to buy an AED 1.5 million home', value: aed(p.total), meta: 'expat living here, first home, 80% loan',
              rows: [['Deposit', aed(p.down)], ['Purchase costs', aed(p.fees)], ['Monthly payment', aed(p.monthly, 10)], ['Longest term', '25 years']],
            }}
          />
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/get-started" className="btn btn-primary">
            Check what I can borrow
          </Link>
          <Link href="/calculators/mortgage-calculator" className="btn btn-ghost">
            Mortgage calculator
          </Link>
        </div>
      </PageHero>
      <Section title="Find your case" intro="The same AED 1.5 million home, for six kinds of buyer.">
        <FigureTable
          table={{
            title: 'What six kinds of buyer need for an AED 1.5 million home',
            head: ['You are', 'A bank can lend', 'Deposit', 'Cash with costs', 'Monthly payment'],
            rows: ROWS,
            note: 'Central Bank limits, except for buyers abroad, where it is the highest share a bank publishes. Costs are worked out for a finished home. Payments use a 4.25% example rate over 25 years, and the bank’s set-up fee is extra.',
          }}
        />
      </Section>
      {GROUPS.map((g, i) => (
        <Section key={g.title} tone={i % 2 ? 'white' : 'mist'} title={g.title} intro={g.intro}>
          <LinkGrid links={g.slugs.map((s) => productBy(s)!).map((x) => ({ title: x.name, body: x.card, href: `/mortgages/${x.slug}` }))} />
        </Section>
      ))}
      <Section title="Buying from abroad" intro="Costs in your currency, the papers to collect, and the rules at home.">
        <LinkGrid cols={4} links={COUNTRIES.map((c) => ({ title: c.name, href: `/mortgages/non-resident-${c.slug}` }))} />
      </Section>
      <Section tone="mist" title="Questions people ask">
        <div className="max-w-3xl">
          <FaqList faqs={FAQS} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
