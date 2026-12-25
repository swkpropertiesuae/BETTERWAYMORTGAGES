import type { Metadata } from 'next';
import { PageHero, Section, LinkGrid, CtaBand } from '@/components/ui';
import RateTable from '@/components/RateTable';
import { publishedRows } from '@/components/BankTerms';
import { RateRequestCard } from '@/components/portal/RequestForms';
import { BANKS } from '@/data/banks';
import { COMPARISONS } from '@/data/compare';
import { bankOf, CHECKED, LABELS, PUBLISHED, RANKED } from '@/lib/bank-terms';
import { longDate } from '@/lib/area-costs';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

const TITLE = fitTitle('Compare UAE Mortgage Banks: Salary, Fees and Rules');
const ABOUT = fitDescription(`What ${PUBLISHED.banks} UAE banks publish about their home loans, side by side: lowest salary, set-up cost, buyers abroad, off-plan and early payments.`);
export const metadata: Metadata = {
  title: TITLE,
  description: ABOUT,
  alternates: { canonical: '/rates' }, openGraph: pageOg(TITLE, ABOUT, '/rates'),
};

const compared = new Set(RANKED.map((t) => t.key));
const guides = COMPARISONS.filter((c) => c.kind === 'topic');
const pairs = COMPARISONS.filter((c) => c.kind === 'banks');

function MarketPanel() {
  return (
    <div className="bw-pricecard bw-bankcard">
      <p className="bw-pricecard__label">What {PUBLISHED.banks} banks publish</p>
      <dl>
        {publishedRows().map(([k, v]) => (
          <div key={k}>
            <dt>{LABELS.en[k]}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Banks', href: '/rates' }]}
        eyebrow="Our 24-bank panel"
        title="24 banks. We make them compete for you."
        capsule={`Set-up fees are close to each other at most UAE banks. What differs is the salary they ask for, whether they lend if you live abroad, and how much you can pay back early. We read the documents of ${PUBLISHED.banks} banks so you can compare them here.`}
        aside={<MarketPanel />}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#rate-request" className="btn btn-primary">
            Get my offers
          </a>
          <a href="#banks" className="btn btn-ghost">
            See the banks
          </a>
        </div>
      </PageHero>
      <Section id="banks" title="What each bank asks for" intro={`Lowest set-up cost first; the two we could not add up are at the end. Checked on ${longDate(CHECKED)}.`}>
        <RateTable banks={RANKED.map(bankOf)} />
      </Section>
      <Section tone="mist" title="Get your own offers" intro="A bank’s rate depends on your income, your deposit and the home, so the public one is rarely yours. One application, and we bring back the offers that fit you. The bank pays us; you pay nothing.">
        <div className="max-w-3xl">
          <RateRequestCard />
        </div>
      </Section>
      <Section title="More lenders" intro="Their terms are part of another bank’s, or not confirmed yet. Each page says which, and what to ask.">
        <LinkGrid
          cols={4}
          links={BANKS.filter((b) => !compared.has(b.key)).map((b) => ({ title: b.name, logo: b.logo, body: `${b.type} · ${b.hq}`, href: `/rates/${b.slug}` }))}
        />
      </Section>
      <Section tone="mist" id="compare" title="Two banks, side by side">
        <LinkGrid links={pairs.map((c) => ({ title: c.title.replace(/ Guide$/, ''), href: `/rates/compare/${c.slug}` }))} />
      </Section>
      <Section title="Guides to the choices you will face">
        <LinkGrid
          links={[
            ...guides.map((c) => ({ title: c.title, href: `/rates/compare/${c.slug}` })),
            { title: 'What happens after the fixed years', href: '/rates/uae-mortgage-rates-eibor-revert-bible' },
            { title: 'Today’s EIBOR from the Central Bank', href: '/rates/eibor-live-tracker' },
          ]}
        />
      </Section>
      <CtaBand />
    </>
  );
}
