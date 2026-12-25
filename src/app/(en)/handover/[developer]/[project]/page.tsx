import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, Facts, FaqList, CtaBand, LinkGrid } from '@/components/ui';
import Calculator from '@/components/calc/Calculator';
import { aedN, near } from '@/components/AreaPrices';
import { basisText, BuildingTable, HandoverCard, HandoverTable, RecentSales, RecordSource, SizeTable, WINDOW } from '@/components/ProjectRecords';
import { PROJECTS, areasOf, devBy, projectsOf, type Project } from '@/data/handover';
import { areaPlaces, longDate, PRICE_SOURCE, START_INCOME, TERM_YEARS } from '@/lib/area-costs';
import { ILLUSTRATIVE_RATE } from '@/lib/math';
import { handoverCost, headline, maxLoanPct, monthYear, projectRecords, RECORD_SOURCE, similarProjects, soldAs, type ProjectRecord } from '@/lib/project-records';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ developer: p.dev, project: p.slug }));
const find = (d: string, s: string) => PROJECTS.find((p) => p.dev === d && p.slug === s);

const n0 = (n: number) => n.toLocaleString('en-US');
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const through = longDate(RECORD_SOURCE.through);
const isAre = (p: Project) => (/ & (?!Co)|, /.test(p.name) ? 'are' : 'is');
const count = (r: ProjectRecord[], k: 'sales' | 'ready') => r.reduce((n, x) => n + x[k], 0);

/** Whether homes were sold before or after completion: it decides how much a bank can lend today. */
function status(p: Project, records: ProjectRecord[], when = `in the ${WINDOW}`): string | null {
  const sales = count(records, 'sales');
  const ready = count(records, 'ready');
  const at = soldAs(records);
  if (at === 'off-plan') return `All ${n0(sales)} homes sold in ${p.name} ${when} were registered as off-plan`;
  if (at === 'ready') return `All ${n0(sales)} homes sold in ${p.name} ${when} were registered as finished`;
  if (at === 'both') return `${n0(sales)} homes were sold in ${p.name} ${when}: ${n0(sales - ready)} off-plan and ${n0(ready)} finished`;
  return null;
}
const planned = (records: ProjectRecord[]) => records.filter((r) => r.register);
const plan = (r: ProjectRecord) => (r.register!.built ? `${r.name} is ${r.register!.built}% built, with completion planned for ${monthYear(r.register!.planned)}` : `${r.name} is at the start of construction, with completion planned for ${monthYear(r.register!.planned)}`);

function meta(p: Project, developer: string) {
  const top = headline(p.slug);
  const title = fitTitle(top ? `${p.name} Handover Mortgage: Prices & Last Payment` : `${p.name} Handover Mortgage: Loan, Fees & Steps`);
  const cost = top && handoverCost(top.price, 50);
  const description = fitDescription(
    top && cost
      ? `A typical home in ${top.record.name} sold for ${aedN(top.price)}. With half left at handover, that is about ${near(cost.monthly)} a month. See prices, sales, fees and income.`
      : `Paying the last part of ${p.name} by ${developer} with a mortgage: how much a bank can lend, the fees left at handover and when to apply.`,
  );
  return { title, description };
}

export async function generateMetadata({ params }: { params: Promise<{ developer: string; project: string }> }): Promise<Metadata> {
  const { developer, project } = await params;
  const p = find(developer, project);
  const d = devBy(developer);
  if (!p || !d) return {};
  const path = `/handover/${developer}/${project}`;
  const { title, description } = meta(p, d.name);
  return { title, description, alternates: { canonical: path }, openGraph: pageOg(title, description, path) };
}

export default async function Page({ params }: { params: Promise<{ developer: string; project: string }> }) {
  const { developer, project } = await params;
  const p = find(developer, project);
  const d = devBy(developer);
  if (!p || !d) notFound();

  const records = projectRecords(p.slug);
  const top = headline(p.slug);
  const at = soldAs(records);
  const state = status(p, records);
  const areas = areasOf(p);
  const place = areas.flatMap((c) => areaPlaces(c.slug))[0];
  // Without sales of its own, the sums use the typical apartment of the community, or a round example.
  const example = top ? null : place ? { price: place.price, what: `a typical apartment in ${place.label}` } : { price: 2_000_000, what: 'an example home' };
  const price = top?.price ?? example!.price;
  const cost = handoverCost(price, 50);
  const plans = planned(records);
  const sized = records.filter((r) => (r.sizes?.length ?? 0) > 0).sort((a, b) => (b.priced ?? 0) - (a.priced ?? 0)).slice(0, 2);
  const newest = top?.record ?? records.filter((r) => r.recent.length).sort((a, b) => b.recent[0].date.localeCompare(a.recent[0].date))[0];
  const nearest = similarProjects(p.slug, 3, true).map((x) => x.project);
  const siblings = nearest.length === 3 ? nearest : projectsOf(p.dev).filter((x) => x.slug !== p.slug).slice(0, 3);
  const similar = similarProjects(p.slug);

  const lending =
    at === 'off-plan'
      ? 'Until a building is complete, a bank can lend up to 50% of the value, so most buyers arrange the loan for the last payment at handover.'
      : at === 'ready'
        ? 'A finished home can be financed at the full limits.'
        : 'A bank can lend up to 50% while a building is unfinished and up to 80% once it is complete, for an expat resident’s first home up to AED 5M.';
  const capsule = top
    ? `A typical home in ${top.record.name} sold for ${aedN(top.price)} (${basisText(top)}). If half of that is still owed at handover, the last payment is ${near(cost.owed)}, or about ${near(cost.monthly)} a month at a ${ILLUSTRATIVE_RATE}% example rate. ${plans.length ? `${list(plans.slice(0, 2).map(plan))}.` : state ? `${status(p, records, 'in those 12 months')}.` : lending}`
    : `${p.name} ${isAre(p)} by ${d.name} in ${p.community}. ${lending}${records.length ? ` Fewer than five sales were registered in the ${WINDOW}, too few for a typical price.` : ''}`;

  const facts: [string, string][] = [
    ['Developer', d.name],
    ['Community', p.community],
    ...(records.length
      ? ([
          [`Sales in the ${WINDOW}`, n0(count(records, 'sales'))],
          ['Sales on record', `${n0(records.reduce((n, r) => n + r.total, 0))} since ${records.map((r) => r.first).sort()[0].slice(0, 4)}`],
        ] as [string, string][])
      : []),
    ...(top?.record.sqft ? [['Typical price per sq ft', aedN(top.record.sqft)] as [string, string]] : []),
    ...(top?.record.low && top.record.high ? [['Middle half of sales', `${aedN(top.record.low)} to ${aedN(top.record.high)}`] as [string, string]] : []),
    ...(plans.length ? [['Registered company', [...new Set(plans.map((r) => r.register!.company))].slice(0, 2).join(', ')] as [string, string]] : []),
    ['Loan while being built', 'Up to 50% of the value'],
    ['Loan once finished', top ? `Up to ${maxLoanPct(price)}% at the typical price` : 'Up to 80% to AED 5M, 70% above'],
  ];

  const faqs = [
    ...(plans.length
      ? [
          {
            q: `When ${isAre(p)} ${p.name} due to be completed?`,
            a: `${list(plans.map(plan))}. These dates are in the Land Department’s project register, in records to ${through}. They are the developer’s plan, so rely on your own completion notice for the payment date.`,
          },
        ]
      : state
        ? [
            {
              q: `${isAre(p) === 'are' ? 'Are' : 'Is'} ${p.name} finished?`,
              a:
                at === 'off-plan'
                  ? `The sales records do not show it yet. ${state}, which means before completion. Ask the developer for the date in your completion notice, because the last payment and the mortgage both depend on it.`
                  : at === 'ready'
                    ? `The sales records say so. ${state}. A finished home can be financed at the full loan limits.`
                    : `The records show both. ${state}. Check which applies to your home: a bank lends up to 50% before completion and up to the full limit after it.`,
            },
          ]
        : []),
    ...(top
      ? [
          {
            q: `How big is the mortgage at handover in ${p.name}?`,
            a: `It depends on how much of the price your payment plan leaves for the end. On a home at ${aedN(price)}, 40% left means about ${near(handoverCost(price, 40).owed)} and 60% left means about ${near(handoverCost(price, 60).owed)}. A bank can lend an expat resident up to ${maxLoanPct(price)}% of the value at that price on a first home, so either amount can be covered in full if the bank’s valuation supports the price.`,
          },
          {
            q: `What income do I need for the last payment in ${p.name}?`,
            a: `${cost.income === START_INCOME ? `About ${aedN(START_INCOME)} a month, where most banks start for expats. That is enough` : `About ${near(cost.income)} a month`} to borrow ${near(cost.loan)} over ${TERM_YEARS} years, with no other loans or cards. Banks test the payment at a higher rate and keep all your debts within 50% of your income.`,
          },
        ]
      : []),
    {
      q: 'Do I pay the 4% Land Department fee again at handover?',
      a: `No, not if it was paid when your off-plan contract was registered. What is left is about ${near(cost.fees)} on a loan of ${near(cost.loan)}: the title deed, the mortgage registration (0.25% of the loan plus AED 290), the trustee office and the bank’s valuation. Your developer may add its own handover charges.`,
    },
    {
      q: `Which banks lend on ${p.name}?`,
      a: 'Each bank keeps its own list of buildings it accepts, and the list changes. Ask for the check on your exact building before the completion notice arrives. We ask the banks for you, and apply only where the building is accepted.',
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Off-plan handover', href: '/handover' },
          ...(d.hub ? [{ name: d.name, href: `/handover/${d.slug}` }] : []),
          { name: p.name, href: `/handover/${d.slug}/${p.slug}` },
        ]}
        eyebrow={`${d.name} · ${p.community}`}
        title={top ? `${p.name}: prices and the mortgage at handover` : `${p.name}: the mortgage at handover`}
        capsule={capsule}
        aside={top ? <HandoverCard typical={top} /> : undefined}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">Ask which banks accept it</Link>
          <Link href="/handover/dubai-off-plan-handover-mortgage-guide" className="btn btn-ghost">How handover loans work</Link>
        </div>
      </PageHero>

      {records.length > 0 && (
        <Section title={`What homes in ${p.name} sell for`} intro={records.length > 1 ? 'Each building or phase has its own prices. Find yours.' : undefined}>
          <BuildingTable records={records} project={p.name} />
          <RecordSource records={records}>
            The typical price is the median: half of the homes sold for more, half for less.{soldAs(records.filter((r) => r.price)) !== 'unknown' && ' “Off-plan” means sold before completion.'}
            {records.some((r) => !r.price && r.recent.length >= 5) && ' Where too few sales have a published median, as with villas registered by plot, we show the middle of the latest sales.'}
          </RecordSource>
        </Section>
      )}

      <Section
        tone="mist"
        title="What is left to pay at handover"
        intro={top ? `On a typical home in ${top.record.name}, at ${aedN(price)}. Find the row that matches your payment plan.` : `On ${example!.what}, at ${aedN(price)}${records.length ? '' : `, because we found no registered sales under the name ${p.name}`}. Find the row that matches your payment plan.`}
      >
        <HandoverTable price={price} />
        <p className="mt-5 max-w-4xl text-[13px] leading-relaxed text-[#4a5568]">
          Our own sums: the whole last payment as a mortgage over {TERM_YEARS} years at a {ILLUSTRATIVE_RATE}% example rate. It fits within the {maxLoanPct(price)}% limit for an expat resident’s first home, if the bank’s valuation supports the price. Income is never shown below {aedN(START_INCOME)} a month, where most banks start. Fees are the title deed,
          mortgage registration, trustee office and valuation, without the developer’s own handover charges.
          {!top && place && (
            <>
              {' '}The price in {place.label} is the median of registered apartment sales in the 12 months to {longDate(PRICE_SOURCE.through)}: <a href={place.url} rel="noopener" className="font-medium text-[#0e6954] underline underline-offset-2">{PRICE_SOURCE.name}</a> (
              <a href={PRICE_SOURCE.licenceUrl} rel="noopener license" className="underline underline-offset-2">licence {PRICE_SOURCE.licence}</a>).
            </>
          )}
        </p>
      </Section>

      {sized.length > 0 && (
        <Section title="Prices by size" intro="Each size with the last half of its price paid by a mortgage.">
          <div className="space-y-10">
            {sized.map((r) => (
              <div key={r.name}>
                {(sized.length > 1 || records.length > 1) && <h3 className="mb-4 font-display text-xl font-bold text-navy">{r.name}</h3>}
                <SizeTable record={r} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {newest && (
        <Section tone={sized.length ? 'mist' : 'white'} title={`Latest registered sales in ${newest.name}`} intro="Compare them with your contract price. The bank’s valuer looks at registered sales too.">
          <RecentSales record={newest} />
        </Section>
      )}

      <Section tone={newest && !sized.length ? 'mist' : 'white'} title={`${p.name}: the facts`}>
        <Facts facts={facts} />
      </Section>

      <Section tone={newest && !sized.length ? 'white' : 'mist'} title="Put in your own contract price">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator
            slug="handover-equity-release"
            {...(top ? { initial: { purchase: Math.min(round(price), 30_000_000), val: Math.min(round(price), 30_000_000), bal: 50, ltv: maxLoanPct(price), ...(at === 'ready' ? { months: 1 } : {}) } } : {})}
          />
        </div>
      </Section>

      <Section title={`${p.name} questions`}>
        <div className="max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>

      {siblings.length + similar.length > 0 && (
        <Section
          tone="mist"
          title={siblings.length ? `More ${d.name} projects` : 'Projects at a similar price'}
          action={areas[0] ? { label: `Buying in ${areas[0].name}`, href: `/areas/${areas[0].emirate}/${areas[0].slug}` } : undefined}
        >
          <LinkGrid links={(siblings.length ? siblings : similar.map((x) => x.project)).map(tile)} />
        </Section>
      )}
      {siblings.length > 0 && similar.length > 0 && (
        <Section title="Other developers at a similar price">
          <LinkGrid links={similar.map((x) => tile(x.project))} />
        </Section>
      )}
      <CtaBand title={`Is your ${p.name} payment coming up?`} body="Start 60 to 90 days before the completion notice. We check which banks accept the building and what they would lend you." />
    </>
  );
}

const round = (n: number) => Math.round(n / 50_000) * 50_000;
function tile(x: Project) {
  const t = headline(x.slug);
  return { title: x.name, body: t ? `${x.community} · typical home ${aedN(t.price)}` : x.community, href: `/handover/${x.dev}/${x.slug}` };
}
