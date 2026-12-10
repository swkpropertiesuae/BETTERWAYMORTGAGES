import type { Metadata } from 'next';
import { PageHero, Section, LinkGrid, CtaBand } from '@/components/ui';
import { RateRequestCard } from '@/components/portal/RequestForms';
import { BANKS } from '@/data/banks';
import { COMPARISONS } from '@/data/compare';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Our 24-Bank UAE Mortgage Panel | Betterway Mortgages'),
  description: fitDescription('Betterway works with 24 licensed UAE banks, conventional and Islamic. One application, every lender, AED 0 advisory fee.'),
  alternates: { canonical: '/rates' }, openGraph: pageOg(fitTitle('Our 24-Bank UAE Mortgage Panel | Betterway Mortgages'), fitDescription('Betterway works with 24 licensed UAE banks, conventional and Islamic. One application, every lender, AED 0 advisory fee.'), '/rates'),
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Rates', href: '/rates' }]}
        eyebrow="Our 24-bank panel"
        title="24 banks. We make them compete for you."
        capsule="Conventional and Islamic, every major UAE lender. Each bank prices your profile differently — so instead of guessing, send us one application and we will bring back the offers that fit you. AED 0 advisory fee."
      />
      <section className="wrap py-10 lg:py-14">
        <div className="max-w-3xl">
          <RateRequestCard />
        </div>
      </section>
      <Section title="Benchmarks & lender directory">
        <LinkGrid
          cols={2}
          links={[
            {
              title: '24-Bank Lender Directory & Revert Guide',
              body: 'Full directory of UAE conventional and Islamic mortgage lenders plus how EIBOR revert margins and floors work.',
              href: '/rates/uae-mortgage-rates-eibor-revert-bible',
              tag: '24 UAE banks',
            },
            {
              title: 'Published CBUAE EIBOR Tracker',
              body: 'Daily 1M, 3M and 6M EIBOR fixings from the Central Bank of the UAE with source dates.',
              href: '/rates/eibor-live-tracker',
              tag: 'Official CBUAE feed',
            },
          ]}
        />
      </Section>
      <Section tone="mist" title="24 UAE mortgage lenders">
        <LinkGrid
          cols={4}
          links={BANKS.map((b) => ({
            title: b.name,
            logo: b.logo,
            body: `${b.type} · ${b.hq}`,
            href: `/rates/${b.slug}`,
          }))}
        />
      </Section>
      <Section id="compare" title="15 side-by-side comparisons">
        <LinkGrid links={COMPARISONS.map((c) => ({ title: c.title, href: `/rates/compare/${c.slug}` }))} />
      </Section>
      <CtaBand />
    </>
  );
}
