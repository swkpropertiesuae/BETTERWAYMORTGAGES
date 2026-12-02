import type { Metadata } from 'next';
import { PageHero, Section, LinkGrid, CtaBand } from '@/components/ui';
import LogoMarquee from '@/components/LogoMarquee';
import { ComparisonMatrixBand } from '@/components/home/PartnerEcosystemBand';
import { BANKS } from '@/data/banks';
import { COMPARISONS } from '@/data/compare';

export const metadata: Metadata = {
  title: 'Our 24-Bank UAE Mortgage Panel | Betterway Mortgages',
  description: 'Betterway works with 24 licensed UAE banks, conventional and Islamic. One application, every lender, AED 0 advisory fee.',
  alternates: { canonical: '/rates' },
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
        <div className="mb-10 border-y border-[#0a1424]/[0.08] py-6">
          <LogoMarquee
            label="24 licensed UAE conventional and Islamic banks"
            items={BANKS.map((b) => ({ id: b.key, label: b.name, logo: b.logo, href: `/rates/${b.slug}` }))}
            speed={64}
          />
        </div>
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
      <ComparisonMatrixBand />
      <Section id="compare" title="15 side-by-side comparisons">
        <LinkGrid links={COMPARISONS.map((c) => ({ title: c.title, href: `/rates/compare/${c.slug}` }))} />
      </Section>
      <CtaBand />
    </>
  );
}
