import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, Facts, FaqList, CtaBand, LinkGrid } from '@/components/ui';
import Calculator from '@/components/calc/Calculator';
import { AREA_GUIDES, COMMUNITIES, EMIRATES, AR_COMMUNITIES, communityBy, type Community } from '@/data/communities';
import { PROJECTS, areasOf } from '@/data/handover';
import { AreaPriceCard, AreaPriceTable, CashBreakdown, PriceSource, aedN, near } from '@/components/AreaPrices';
import { areaPlaces, homeCost, longDate, PRICE_SOURCE, similarlyPriced, START_INCOME } from '@/lib/area-costs';
import { FigurePanel, FigureTable } from '@/components/MortgageFigures';
import { latestTable, leadVilla, villaCard, villaGroups, villaPlace, villaTable, VILLA_SOURCE } from '@/lib/villa-prices';
import { ILLUSTRATIVE_RATE } from '@/lib/math';
import { communityFramework } from '@/lib/derive';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

/** The two sentences search engines and assistants quote: price, cash, monthly payment, source and date. */
function answer(slug: string) {
  const place = areaPlaces(slug)[0];
  if (!place) return null;
  const cost = homeCost(place.price);
  return { place, cost, through: longDate(PRICE_SOURCE.through) };
}

/** The same for a community of villas and townhouses, which has no published apartment price. */
function villaAnswer(c: Community) {
  const group = areaPlaces(c.slug).length ? undefined : leadVilla(c.slug);
  return group ? { group, where: villaPlace(group, c.name), cost: homeCost(group.price), through: longDate(VILLA_SOURCE.through) } : null;
}

function meta(c: Community) {
  const e = EMIRATES[c.emirate];
  const a = answer(c.slug);
  const v = villaAnswer(c);
  return a
    ? {
        title: fitTitle(`${c.name} Mortgage: Home Prices & Monthly Cost`),
        description: fitDescription(`A typical ${a.place.label} apartment sells for ${aedN(a.place.price)}. See the deposit, fees, monthly payment and income you need, from registered sales.`),
      }
    : v
    ? {
        title: fitTitle(`${c.name} Mortgage: Villa Prices & Monthly Cost`),
        description: fitDescription(`A typical home in ${v.where} sold for ${near(v.group.price)}. See the deposit, fees, monthly payment and income you need, from registered sales.`),
      }
    : {
        title: fitTitle(`${c.name} Mortgage Guide — Deposit, Fees & Transfer Rules`),
        description: fitDescription(`Buying in ${c.name} (${e.name}) with a UAE mortgage: how much a bank can lend, ${e.regulator} transfer rules, developers and a budget calculator.`),
      };
}

export const dynamicParams = false;
export const generateStaticParams = () => COMMUNITIES.map((c) => ({ emirate: c.emirate, community: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ emirate: string; community: string }> }): Promise<Metadata> {
  const { emirate, community } = await params;
  const c = communityBy(emirate, community);
  if (!c) return {};
  const path = `/areas/${emirate}/${community}`;
  const { title, description } = meta(c);
  return {
    title,
    description,
    alternates: { canonical: path, ...(AR_COMMUNITIES.includes(c.slug) ? { languages: hreflang(path, { 'ar-AE': `/ar${path}` }) } : {}) },
    openGraph: pageOg(title, description, path),
  };
}

export default async function Page({ params }: { params: Promise<{ emirate: string; community: string }> }) {
  const { emirate, community } = await params;
  const c = communityBy(emirate, community);
  if (!c) notFound();
  const e = EMIRATES[c.emirate];
  const fw = communityFramework(c);
  const projects = PROJECTS.filter((p) => areasOf(p).includes(c)).slice(0, 6);
  const places = areaPlaces(c.slug);
  const a = answer(c.slug);
  const v = villaAnswer(c);
  const villas = villaGroups(c.slug);
  const latest = latestTable(c.slug, `Latest registered sales in ${c.name}`);
  const similar = similarlyPriced(c.slug);
  const nearby = COMMUNITIES.filter((x) => x.emirate === c.emirate && x.slug !== c.slug && x.stock === c.stock).slice(0, 4);
  const rented = places.find((p) => p.rent);
  const oneBed = places[0]?.beds.find((b) => b.beds === 1);
  const asked = oneBed ?? places[0];
  /** The villa group to answer about: the page's own lead, or the least expensive one beside the apartments. */
  const villa = v ? v.group : [...villas].sort((x, y) => x.price - y.price)[0];
  const villaCost = villa && homeCost(villa.price);

  const faqs = [
    ...(a && asked
      ? [
          {
            q: `How much does a ${oneBed ? 'one-bedroom apartment' : 'typical apartment'} in ${a.place.label} cost per month with a mortgage?`,
            a: `About ${near(homeCost(asked.price).monthly)} a month. That is for a home at the typical price of ${aedN(asked.price)}, a ${homeCost(asked.price).downPct}% deposit, 25 years and an example rate of ${ILLUSTRATIVE_RATE}%. Your own rate depends on your bank and profile.`,
          },
          {
            q: `How much cash do I need to buy in ${a.place.label}?`,
            a: `About ${near(homeCost(asked.price).cash.total)} for a home at ${aedN(asked.price)}: a deposit of ${aedN(homeCost(asked.price).cash.down)}, plus about ${near(homeCost(asked.price).cash.fees)} in Land Department, agency, registration and valuation costs. This is for an expat resident buying a first home. UAE nationals can put down 15% up to AED 5M.`,
          },
          {
            q: `What salary do I need for a mortgage in ${a.place.label}?`,
            a: `${homeCost(asked.price).income === START_INCOME ? `About ${aedN(START_INCOME)} a month, where most banks start for expats. That is enough` : `Around ${near(homeCost(asked.price).income)} a month`} for a home at ${aedN(asked.price)}, if you have no other loans or cards. Banks test the payment at a higher rate and keep all your debts within 50% of your income, so existing debts raise the figure.`,
          },
        ]
      : []),
    ...(villa && villaCost
      ? [
          {
            q: `How much cash do I need for a home in ${villaPlace(villa, c.name)}?`,
            a: `About ${near(villaCost.cash.total)} at the typical price of ${near(villa.price)}: a deposit of ${near(villaCost.cash.down)}, which is ${villaCost.downPct}% for an expat resident buying a first home, and about ${near(villaCost.cash.fees)} in fees. The payment is then about ${near(villaCost.monthly)} a month over 25 years at a ${ILLUSTRATIVE_RATE}% example rate.`,
          },
          ...(v
            ? [
                {
                  q: `What income does a bank look for on a home in ${c.name}?`,
                  a: `${villaCost.income === START_INCOME ? `About ${aedN(START_INCOME)} a month, where most banks start for expats, is enough` : `Around ${near(villaCost.income)} a month`} for a home at ${near(villa.price)}, if you have no other loans or cards. A larger deposit lowers it.`,
                },
              ]
            : []),
        ]
      : []),
    {
      q: `Can expats and non-residents get a mortgage in ${c.name}?`,
      a: `Yes. ${c.name} is a freehold area. Expat residents can borrow up to 80% on a first home up to AED 5M and 70% above that. Non-residents can apply too, usually with a larger deposit; the amount depends on the bank.`,
    },
    {
      q: `How do banks value homes in ${c.name}?`,
      a: `Once you and the seller have signed the contract${c.emirate === 'dubai' ? ' (Form F)' : ''}, the bank sends an approved valuer, who compares the home with recent registered sales. The bank lends against the lower of the price and the valuation, so ask for a valuation clause before you hand over a deposit cheque.`,
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Areas', href: '/areas' },
          { name: e.name, href: `/areas/${c.emirate}` },
          { name: c.name, href: `/areas/${c.emirate}/${c.slug}` },
        ]}
        eyebrow={`${e.name} · ${c.stock}`}
        title={a || v ? `Buying in ${c.name} with a mortgage: what it really costs` : `Buying in ${c.name} with a mortgage: deposit, fees and transfer rules`}
        capsule={
          a
            ? `A typical apartment in ${a.place.label} sold for ${aedN(a.place.price)} in the 12 months to ${a.through}. An expat resident buying a first home at that price needs about ${near(a.cost.cash.total)} in cash, fees included, then pays about ${near(a.cost.monthly)} a month at a ${ILLUSTRATIVE_RATE}% example rate.`
            : v
            ? `A typical home in ${v.where} sold for ${near(v.group.price)}, going by the latest ${v.group.sales} registered sales to ${v.through}. An expat resident buying a first home at that price needs about ${near(v.cost.cash.total)} in cash, fees included, then pays about ${near(v.cost.monthly)} a month at a ${ILLUSTRATIVE_RATE}% example rate.`
            : `${c.name} is a freehold community in ${e.name}, registered with the ${e.regulator}, with ${c.stock === 'Mixed' ? 'apartments and villas' : c.stock.toLowerCase()} by ${c.devs}. On a finished first home up to AED 5M, a bank can lend expat residents up to 80% of the value and UAE nationals up to 85%.`
        }
        aside={a ? <AreaPriceCard place={a.place} /> : v ? <FigurePanel card={villaCard(v.group, c.name)} /> : undefined}
      />

      {a && (
        <Section
          id="prices"
          title={`What homes in ${places.map((p) => p.label).join(' and ')} sell for`}
          intro="Registered sales from the Dubai Land Department, with the cash, monthly payment and income each home would take."
        >
          <AreaPriceTable places={places} />
          <PriceSource url={a.place.url} />
        </Section>
      )}

      {villas.length > 0 && (
        <Section id={a ? 'villas' : 'prices'} title={`What villas and townhouses in ${c.name} sell for`}>
          <FigureTable table={villaTable(c.slug, `Villa and townhouse prices in ${c.name}`)} />
          <PriceSource url={VILLA_SOURCE.url} method={false} />
        </Section>
      )}

      {v && (
        <Section tone="mist" title={`Where the cash goes on a ${near(v.group.price)} home`}>
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
            <CashBreakdown price={v.group.price} />
            <div className="space-y-5 text-[16px] leading-relaxed text-[#4a5568]">
              <p>
                The deposit is {v.cost.downPct}% because {v.cost.downPct === 20 ? 'banks can lend expat residents up to 80% on a first home up to AED 5M' : 'above AED 5M banks can lend expat residents up to 70% on a first home'}. The other
                costs, about {near(v.cost.cash.fees)} here, are paid once and can’t be added to the loan.
              </p>
              <p>
                Plot size and position move the price: half of the homes in {v.where} sold for between {near(v.group.low)} and {near(v.group.high)}.
              </p>
              {AREA_GUIDES[c.slug] && (
                <p>
                  New to the area? Read our{' '}
                  <Link href={`/insights/${AREA_GUIDES[c.slug]}`} className="font-medium text-[#0e6954] underline underline-offset-2">{c.name} mortgage guide</Link>.
                </p>
              )}
            </div>
          </div>
        </Section>
      )}

      {latest.rows.length > 0 && (
        <Section title={latest.title}>
          <FigureTable table={latest} />
        </Section>
      )}

      {a && (
        <Section tone="mist" title={`Where the cash goes on a ${aedN(a.place.price)} home`}>
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
            <CashBreakdown price={a.place.price} />
            <div className="space-y-5 text-[16px] leading-relaxed text-[#4a5568]">
              <p>
                The deposit is {a.cost.downPct}% because {a.cost.downPct === 20 ? 'banks can lend expat residents up to 80% on a first home up to AED 5M' : 'above AED 5M banks can lend expat residents up to 70% on a first home'}. The rest is
                fees you pay once, in the weeks around the transfer. They come to about {near(a.cost.cash.fees)} here, and they can’t be added to the loan.
              </p>
              {a.place.low && a.place.high && (
                <p>
                  Prices vary widely by building and view: the middle half of {a.place.label} sales fell between {aedN(a.place.low)} and {aedN(a.place.high)}.
                  {a.place.sqft ? ` The typical price per square foot was ${aedN(a.place.sqft)}.` : ''}
                </p>
              )}
              {!a.place.low && a.place.sqft && <p>The typical price per square foot was {aedN(a.place.sqft)}.</p>}
              {AREA_GUIDES[c.slug] && (
                <p>
                  New to the area? Read our{' '}
                  <Link href={`/insights/${AREA_GUIDES[c.slug]}`} className="font-medium text-[#0e6954] underline underline-offset-2">{a.place.label} mortgage guide</Link>.
                </p>
              )}
              {rented?.rent && (
                <p>
                  Renting instead? A typical new apartment lease in {rented.label} was {aedN(rented.rent)} a year, about {near(rented.rent / 12)} a month. Compare the two with the{' '}
                  <Link href="/calculators/rent-vs-buy-dubai" className="font-medium text-[#0e6954] underline underline-offset-2">rent or buy calculator</Link>.
                </p>
              )}
            </div>
          </div>
        </Section>
      )}

      <Section title={`The rules for buying in ${c.name}`}>
        <Facts
          facts={[
            ['Property stock', fw.stock],
            ['Notable developers', fw.developers],
            ['Land registry', e.regulator],
            ['Transfer fee schedule', e.transferFee],
            ['Expat 1st-home LTV', fw.residentFirstHomeLtv],
            ['UAE National 1st-home LTV', fw.nationalFirstHomeLtv],
          ]}
        />
        <p className="mt-4 text-xs text-slate">
          Banks lend against the lower of the agreed price and their own valuation.
        </p>
      </Section>

      <Section tone="mist" title={`Put in your own numbers for ${c.name}`} intro={c.emirate === 'dubai' ? undefined : `The deposit and monthly payment work anywhere in the UAE. The transfer and registration fees shown are Dubai’s, so ask for the ones that apply in ${e.name}.`}>
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="mortgage-calculator" {...(a ? { initial: { price: Math.round(a.place.price / 50_000) * 50_000, down: a.cost.downPct } } : v ? { initial: { price: Math.round(v.group.price / 50_000) * 50_000, down: v.cost.downPct } } : {})} />
        </div>
      </Section>

      {projects.length > 0 && (
        <Section title={`Off-plan & handover developments in ${c.name}`}>
          <LinkGrid links={projects.map((p) => ({ title: p.name, body: p.community, href: `/handover/${p.dev}/${p.slug}` }))} />
        </Section>
      )}

      <Section tone={projects.length ? 'mist' : 'white'} title={`${c.name} mortgage FAQ`}>
        <div className="max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>

      {(similar.length > 0 || nearby.length > 0) && (
        <Section tone={projects.length ? 'white' : 'mist'} title={similar.length ? 'Areas with similar prices' : `Other ${e.name} communities`} action={similar.length ? { label: 'All Dubai prices', href: '/areas/dubai' } : undefined}>
          <LinkGrid
            cols={4}
            links={
              similar.length
                ? similar.map((x) => ({ title: x.community.name, body: `Typical apartment ${aedN(x.place.price)}`, href: `/areas/${x.community.emirate}/${x.community.slug}` }))
                : nearby.map((x) => ({ title: x.name, body: leadVilla(x.slug) ? `Typical home ${near(leadVilla(x.slug)!.price)}` : `${x.stock} · ${x.devs}`, href: `/areas/${x.emirate}/${x.slug}` }))
            }
          />
        </Section>
      )}
      <CtaBand title={`Planning to buy in ${c.name}?`} />
    </>
  );
}
