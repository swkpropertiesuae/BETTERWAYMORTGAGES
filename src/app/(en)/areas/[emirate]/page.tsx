import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, CtaBand, JsonLd, LinkGrid } from '@/components/ui';
import { PriceSource, aedN, near } from '@/components/AreaPrices';
import { areaPlaces, homeCost, longDate, PRICE_SOURCE, pricedPlaces } from '@/lib/area-costs';
import { ILLUSTRATIVE_RATE } from '@/lib/math';
import { SITE } from '@/data/site';
import { COMMUNITIES, EMIRATES, type Emirate } from '@/data/communities';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => (Object.keys(EMIRATES) as Emirate[]).map((emirate) => ({ emirate }));

const copy = (key: Emirate) => {
  const e = EMIRATES[key];
  return key === 'dubai'
    ? {
        title: fitTitle('Dubai Property Prices by Area, with Mortgage Costs'),
        description: fitDescription(`Typical apartment prices in ${pricedPlaces().length} Dubai areas from registered sales, with the cash, monthly payment and income each one takes.`),
      }
    : {
        title: fitTitle(`${e.name} Freehold Communities — Land Registry & Mortgage Guide`),
        description: fitDescription(`Directory of ${e.name} freehold communities registered under ${e.regulator}, including property types, master developers and CBUAE mortgage rules.`),
      };
};

export async function generateMetadata({ params }: { params: Promise<{ emirate: string }> }): Promise<Metadata> {
  const key = (await params).emirate as Emirate;
  if (!EMIRATES[key]) return {};
  const { title, description } = copy(key);
  return { title, description, alternates: { canonical: `/areas/${key}` }, openGraph: pageOg(title, description, `/areas/${key}`) };
}

/** Beside the Dubai heading: where most apartments change hands. */
function BusiestAreas() {
  const top = pricedPlaces().sort((a, b) => b.place.sales - a.place.sales).slice(0, 5);
  return (
    <div className="bw-pricecard">
      <p className="bw-pricecard__label">Where most apartments were sold</p>
      <dl>
        {top.map(({ community, place }) => (
          <div key={place.label}>
            <dt>
              <Link href={`/areas/dubai/${community.slug}`} className="underline-offset-4 hover:underline">{place.label}</Link>
              <span>{place.sales.toLocaleString('en-US')} sales</span>
            </dt>
            <dd className="num">{aedN(place.price)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Dubai: every place with registered prices, cheapest first. */
function DubaiPrices() {
  const rows = pricedPlaces();
  const max = rows[rows.length - 1].place.price;
  return (
    <>
      <div className="bw-surface overflow-hidden">
        <table className="bw-pricetable">
          <caption className="sr-only">Typical apartment price and mortgage cost by Dubai community, cheapest first</caption>
          <thead>
            <tr>
              <th scope="col">Area</th>
              <th scope="col">Typical apartment</th>
              <th scope="col">Cash needed</th>
              <th scope="col">Monthly payment</th>
              <th scope="col">Income needed</th>
              <th scope="col">Sales</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ community, place }) => {
              const c = homeCost(place.price);
              return (
                <tr key={place.label}>
                  <th scope="row">
                    <Link href={`/areas/dubai/${community.slug}`}>{place.label}</Link>
                  </th>
                  <td data-label="Typical apartment">
                    <span className="num">{aedN(place.price)}</span>
                    <i className="bw-pricetable__bar" aria-hidden="true" style={{ width: `${(place.price / max) * 100}%` }} />
                  </td>
                  <td data-label="Cash needed"><span className="num">{near(c.cash.total)}</span></td>
                  <td data-label="Monthly payment"><span className="num">{near(c.monthly)}</span></td>
                  <td data-label="Income needed"><span className="num">{near(c.income)}</span></td>
                  <td data-label="Sales"><span className="num">{place.sales.toLocaleString('en-US')}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <PriceSource />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Dataset',
          name: 'Dubai apartment prices by area with mortgage costs',
          description: `Median registered apartment price in ${rows.length} Dubai communities over the 12 months to ${longDate(PRICE_SOURCE.through)}, with the cash, monthly payment and income needed to buy with a UAE mortgage.`,
          url: `${SITE.url}/areas/dubai`,
          creator: { '@id': `${SITE.url}/#org` },
          license: PRICE_SOURCE.licenceUrl,
          isBasedOn: PRICE_SOURCE.url,
          creditText: PRICE_SOURCE.name,
          dateModified: PRICE_SOURCE.through,
          temporalCoverage: `${Number(PRICE_SOURCE.through.slice(0, 4)) - 1}${PRICE_SOURCE.through.slice(4)}/${PRICE_SOURCE.through}`,
          spatialCoverage: { '@type': 'Place', name: 'Dubai, United Arab Emirates' },
          variableMeasured: ['Median apartment price (AED)', 'Registered sales', 'Cash needed to buy (AED)', 'Monthly mortgage payment (AED)', 'Monthly income needed (AED)'],
          isAccessibleForFree: true,
        }}
      />
    </>
  );
}

export default async function Page({ params }: { params: Promise<{ emirate: string }> }) {
  const key = (await params).emirate as Emirate;
  const e = EMIRATES[key];
  if (!e) notFound();
  const list = COMMUNITIES.filter((c) => c.emirate === key);
  if (key === 'dubai') {
    const priced = pricedPlaces();
    const [low, high] = [priced[0], priced[priced.length - 1]];
    const others = list.filter((c) => !areaPlaces(c.slug).length);
    return (
      <>
        <PageHero
          crumbs={[
            { name: 'Areas', href: '/areas' },
            { name: e.name, href: '/areas/dubai' },
          ]}
          eyebrow="Registered sales"
          title="Dubai property prices by area: and what each one costs with a mortgage"
          capsule={`Typical apartment prices in ${priced.length} Dubai areas run from ${aedN(low.place.price)} (${low.place.label}) to ${aedN(high.place.price)} (${high.place.label}), in the 12 months to ${longDate(PRICE_SOURCE.through)}. Beside each: the cash an expat resident needs, the monthly payment at a ${ILLUSTRATIVE_RATE}% example rate, and the income a bank looks for.`}
          aside={<BusiestAreas />}
        />
        <Section id="prices" title={`${priced.length} areas, cheapest first`} intro="Open an area for prices by bedroom, every fee and a calculator set to that price.">
          <DubaiPrices />
        </Section>
        <Section tone="mist" title="More Dubai communities" intro="Mostly villas and townhouses, or places with too few registered apartment sales to give a fair typical price.">
          <LinkGrid cols={4} links={others.map((c) => ({ title: c.name, body: `${c.stock} · ${c.devs}`, href: `/areas/dubai/${c.slug}` }))} />
        </Section>
        <CtaBand title="Found an area you can afford?" />
      </>
    );
  }
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Areas', href: '/areas' },
          { name: e.name, href: `/areas/${key}` },
        ]}
        eyebrow="Freehold communities"
        title={`${e.name} freehold communities & land-registry mortgage guide`}
        capsule={`Overview of ${list.length} designated freehold residential communities in ${e.name}. Property transfers and first-degree mortgage registrations are overseen by ${e.regulator} (${e.transferFee}). Open any community below to model your deposit and closing budget.`}
      />
      <Section title={`${list.length} freehold communities in ${e.name}`}>
        <div className="overflow-x-auto bw-surface">
          <table className="table-bw min-w-[640px]">
            <thead>
              <tr>
                <th>Community</th>
                <th>Property stock</th>
                <th>Notable developers</th>
                <th>Land registry</th>
              </tr>
            </thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.slug}>
                  <th scope="row" className="font-sans">
                    <Link href={`/areas/${key}/${c.slug}`} className="font-semibold text-navy hover:text-teal">
                      {c.name}
                    </Link>
                  </th>
                  <td className="font-sans text-slate">{c.stock}</td>
                  <td className="font-sans text-sm text-slate">{c.devs}</td>
                  <td className="font-sans text-sm text-slate">{e.regulator}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
