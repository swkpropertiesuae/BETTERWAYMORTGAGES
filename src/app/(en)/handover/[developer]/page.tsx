import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero, Section, FaqList, CtaBand } from '@/components/ui';
import Calculator from '@/components/calc/Calculator';
import { aedN, near } from '@/components/AreaPrices';
import { an, ProjectTable, RecordCredit, WINDOW } from '@/components/ProjectRecords';
import { DEVELOPERS, devBy, projectsOf } from '@/data/handover';
import { START_INCOME } from '@/lib/area-costs';
import { handoverCost, projectRows } from '@/lib/project-records';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => DEVELOPERS.filter((d) => d.hub).map((d) => ({ developer: d.slug }));

/** What the sales records say about this developer's projects. */
function summary(slug: string) {
  const rows = projectRows(projectsOf(slug));
  const priced = rows.filter((r) => r.typical);
  const busiest = [...rows].sort((a, b) => b.sales - a.sales)[0];
  return { rows, low: priced[0], high: priced[priced.length - 1], busiest, sales: rows.reduce((n, r) => n + r.sales, 0), finished: rows.filter((r) => r.soldAs === 'ready' || r.soldAs === 'both') };
}

function meta(slug: string, name: string) {
  const { rows, low, high } = summary(slug);
  return {
    title: fitTitle(`${name} Handover Mortgages: Prices & Last Payment`),
    description: fitDescription(
      low
        ? low === high
          ? `A typical home in ${low.project.name} sold for ${aedN(low.typical!.price)}. See the last payment at handover, the fees and the income you need.`
          : `${rows.length} ${name} projects compared: typical homes from ${aedN(low.typical!.price)} to ${aedN(high.typical!.price)}, the last payment at handover and the monthly payment.`
        : `Paying the last part of ${an(name)} ${name} home with a mortgage: how much a bank can lend, the fees left at handover and when to apply.`,
    ),
  };
}

export async function generateMetadata({ params }: { params: Promise<{ developer: string }> }): Promise<Metadata> {
  const d = devBy((await params).developer);
  if (!d) return {};
  const { title, description } = meta(d.slug, d.name);
  return { title, description, alternates: { canonical: `/handover/${d.slug}` }, openGraph: pageOg(title, description, `/handover/${d.slug}`) };
}

export default async function Page({ params }: { params: Promise<{ developer: string }> }) {
  const d = devBy((await params).developer);
  if (!d?.hub) notFound();
  const { rows, low, high, busiest, sales, finished } = summary(d.slug);
  const prices = !low
    ? ''
    : low === high
      ? `A typical home in ${low.project.name} sold for ${aedN(low.typical!.price)}`
      : `Typical homes run from ${aedN(low.typical!.price)} in ${low.project.name} to ${aedN(high.typical!.price)} in ${high.project.name}`;
  const cost = low && handoverCost(low.typical!.price, 50);

  const faqs = [
    ...(low && cost
      ? [
          {
            q: `How much do ${d.name} homes sell for?`,
            a: `${prices}, in registered sales over the ${WINDOW}. ${rows.length > 1 ? `The projects listed here had ${sales.toLocaleString('en-US')} sales in that time, most of them in ${busiest.project.name}.` : `The project had ${sales.toLocaleString('en-US')} sales in that time.`}`,
          },
          {
            q: `How big is the last payment on ${an(d.name)} ${d.name} home?`,
            a: `It is the share your payment plan leaves for handover. At ${aedN(low.typical!.price)}, the typical price in ${low.project.name}, half left means ${near(cost.owed)}. With a mortgage that is about ${near(cost.monthly)} a month, and a bank looks for an income of ${cost.income === START_INCOME ? `at least ${aedN(START_INCOME)}` : `about ${near(cost.income)}`} a month.`,
          },
        ]
      : []),
    ...(finished.length
      ? [
          {
            q: `Which ${d.name} projects already have finished homes?`,
            a: `The sales records show finished homes sold in ${finished.map((r) => r.project.name).join(', ')} during the ${WINDOW}. A finished home can be financed at the full limits: up to 80% for an expat resident’s first home up to AED 5M.`,
          },
        ]
      : []),
    {
      q: `When should I apply for a mortgage on ${an(d.name)} ${d.name} handover?`,
      a: 'Get your income papers and credit report ready 60 to 90 days before you expect the completion notice. Pre-approvals last 60 to 90 days, so applying much earlier means doing it twice.',
    },
    {
      q: `Do banks lend on every ${d.name} building?`,
      a: 'No. Each bank keeps its own list of accepted buildings and changes it often. The check is on your exact building, so ask before the completion notice arrives.',
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Off-plan handover', href: '/handover' },
          { name: d.name, href: `/handover/${d.slug}` },
        ]}
        eyebrow="Handover mortgages by developer"
        title={`${d.name}: prices and the mortgage at handover`}
        capsule={[d.blurb, prices && `${prices}.`, cost && `With half still owed at handover, a home in ${low.project.name} needs a mortgage of about ${near(cost.loan)}, or ${near(cost.monthly)} a month.`].filter(Boolean).join(' ')}
      />

      <Section title={rows.length > 1 ? `${d.name} projects compared` : `${d.name} in the records`} intro={rows.length > 1 ? 'Lowest typical price first. Open a project for prices by building and size, its latest sales and its own sums.' : 'Open the project for the loan, the fees and its own sums.'}>
        <ProjectTable rows={rows} by="community" caption={`${d.name} projects: typical price, the payment at handover and sales`} />
        <RecordCredit />
      </Section>

      <Section tone="mist" title={`Work out your ${d.name} handover payment`}>
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="handover-equity-release" />
        </div>
      </Section>

      <Section title={`${d.name} handover questions`}>
        <div className="max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>
      <CtaBand title={`Is your ${d.name} handover coming up?`} body="Start 60 to 90 days before the completion notice. We check which banks accept your building and what they would lend you." />
    </>
  );
}
