import type { Metadata } from 'next';
import { PageHero, Section, LinkGrid, CtaBand } from '@/components/ui';
import { TOOLS, toolHref } from '@/data/tools';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('UAE Mortgage Calculators & Closing Planning Tools'),
  description: fitDescription('Twelve ungated UAE mortgage calculators built on statutory CBUAE and DLD rules: monthly repayments, upfront fees, 50% DBR, fixed-to-revert, buyout and handover.'),
  alternates: { canonical: '/calculators' }, openGraph: pageOg(fitTitle('UAE Mortgage Calculators & Closing Planning Tools'), fitDescription('Twelve ungated UAE mortgage calculators built on statutory CBUAE and DLD rules: monthly repayments, upfront fees, 50% DBR, fixed-to-revert, buyout and handover.'), '/calculators'),
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Calculators', href: '/calculators' }]}
        title="Free UAE mortgage calculators."
        capsule="Twelve calculators and checklists that follow the Central Bank and Dubai Land Department rules. Work out your monthly payment, your upfront costs, how much you can borrow, whether switching bank saves money, and what to put in Form F. No sign-up."
      />
      <Section title="Calculators">
        <LinkGrid links={TOOLS.filter((t) => t.base === 'calculators').map((t) => ({ title: t.name, body: t.capsule.split('. ')[0] + '.', href: toolHref(t) }))} />
      </Section>
      <Section tone="mist" title="Closing and paperwork tools">
        <LinkGrid links={TOOLS.filter((t) => t.base === 'tools').map((t) => ({ title: t.name, body: t.capsule.split('. ')[0] + '.', href: toolHref(t) }))} />
      </Section>
      <CtaBand />
    </>
  );
}
