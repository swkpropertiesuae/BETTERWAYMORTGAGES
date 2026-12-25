import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, CtaBand, LinkGrid } from '@/components/ui';
import { near } from '@/components/AreaPrices';
import { ProjectTable, RecordCredit, WINDOW } from '@/components/ProjectRecords';
import { DEVELOPERS, PROJECTS, projectsOf } from '@/data/handover';
import { handoverCost, inBand, PRICE_BANDS, projectRows } from '@/lib/project-records';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

const rows = projectRows();
const priced = rows.filter((r) => r.typical);
const middle = priced[priced.length >> 1].typical!.price;
const unpriced = rows.filter((r) => !r.typical);
const title = fitTitle('Dubai Off-Plan Projects: Prices & Last Payment');
const description = fitDescription(`${priced.length} off-plan projects compared by registered sale prices: the typical home, what is left to pay at handover and the monthly mortgage payment.`);

export const metadata: Metadata = { title, description, alternates: { canonical: '/handover' }, openGraph: pageOg(title, description, '/handover') };

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Off-plan handover', href: '/handover' }]}
        eyebrow="Off-plan handover"
        title="Dubai off-plan projects: prices and the last payment compared"
        capsule={`${priced.length} projects with their registered sale prices over the ${WINDOW}. While a home is being built, a bank can lend up to 50% of its value. Once it is complete, an expat resident can borrow up to 80% on a first home up to AED 5M, so most buyers use a mortgage for the last payment. For the project in the middle of this list, half the price left at handover is ${near(handoverCost(middle, 50).owed)}, about ${near(handoverCost(middle, 50).monthly)} a month.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/handover/dubai-off-plan-handover-mortgage-guide" className="btn btn-primary">How handover loans work</Link>
          <a href="#developers" className="btn btn-ghost">Browse by developer</a>
        </div>
      </PageHero>

      {PRICE_BANDS.map((b, i) => (
        <Section
          key={b.id}
          id={b.id}
          tone={i % 2 ? 'mist' : 'white'}
          title={b.title}
          intro={b.to === Infinity ? 'Above AED 5M a bank can lend an expat resident up to 70% on a finished first home.' : i === 0 ? 'Lowest typical price first. Open a project for prices by building and size.' : undefined}
        >
          <ProjectTable rows={inBand(rows, b)} caption={`${b.title}: typical price, the payment at handover and sales`} />
          {i === 0 && <RecordCredit />}
        </Section>
      ))}

      <Section title="Projects without a typical price" intro="Outside Dubai’s records, or with fewer than five registered sales in the period. Their pages explain the loan and the fees.">
        <LinkGrid links={unpriced.map((r) => ({ title: r.project.name, body: `${r.developer} · ${r.project.community}`, href: `/handover/${r.project.dev}/${r.project.slug}` }))} />
      </Section>

      <Section id="developers" tone="mist" title="By developer">
        <LinkGrid
          cols={4}
          links={DEVELOPERS.filter((d) => d.hub).map((d) => ({ title: d.name, body: `${projectsOf(d.slug).length} project${projectsOf(d.slug).length > 1 ? 's' : ''}`, href: `/handover/${d.slug}` }))}
        />
      </Section>
      <CtaBand title="Is your handover coming up?" body={`Tell us which of these ${PROJECTS.length} projects is yours, or any other. We check which banks accept the building and what they would lend you.`} />
    </>
  );
}
