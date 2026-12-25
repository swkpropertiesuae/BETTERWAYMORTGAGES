import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, FaqList, CtaBand, LinkGrid, JsonLd } from '@/components/ui';
import { BankLogo, Points } from '@/components/BankTerms';
import { FigurePanel, FigureTable, OfficialSources } from '@/components/MortgageFigures';
import Calculator from '@/components/calc/Calculator';
import RateTable from '@/components/RateTable';
import { PRODUCTS, productBy } from '@/data/products';
import { COUNTRIES, type Country } from '@/data/countries';
import { BANKS } from '@/data/banks';
import { bankOf, CHECKED, RANKED } from '@/lib/bank-terms';
import { countryCard, countryFaqs, countryOpening, countryTable } from '@/lib/country-figures';
import { figures, relatedTo } from '@/lib/mortgage-figures';
import { longDate } from '@/lib/area-costs';
import { toolBy } from '@/data/tools';
import { SITE } from '@/data/site';
import { AR_PRODUCTS } from '@/data/ar';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

const LEND_ABROAD = RANKED.filter((t) => t.abroad?.ok).map(bankOf);

export const dynamicParams = false;
const NR = 'non-resident-';
const countryOf = (slug: string) => (slug.startsWith(NR) && slug !== 'non-resident-dubai' ? COUNTRIES.find((c) => c.slug === slug.slice(NR.length)) : undefined);

export function generateStaticParams() {
  return [...PRODUCTS.map((p) => ({ slug: p.slug })), ...COUNTRIES.map((c) => ({ slug: NR + c.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = countryOf(slug);
  if (c) {
    const title = fitTitle(`Dubai Mortgage from ${c.place.replace(/^the /, '').replace(/^./, (x) => x.toUpperCase())}: Costs, Papers and Tax Rules`);
    const description = fitDescription(countryOpening(c));
    return { title, description, alternates: { canonical: `/mortgages/${slug}` }, openGraph: pageOg(title, description, `/mortgages/${slug}`) };
  }
  const p = productBy(slug);
  return p ? { title: fitTitle(p.title), description: fitDescription(p.capsule), alternates: { canonical: `/mortgages/${slug}`, ...(AR_PRODUCTS[slug] ? { languages: hreflang(`/mortgages/${slug}`, { 'ar-AE': `/ar/mortgages/${slug}` }) } : {}) }, openGraph: pageOg(fitTitle(p.title), fitDescription(p.capsule), `/mortgages/${slug}`) } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = countryOf(slug);
  if (c) return <CountryPage slug={slug} c={c} />;
  const p = productBy(slug);
  if (!p) notFound();
  const tool = toolBy(p.calc)!;
  const { card, tables } = figures(slug);
  const [first, ...rest] = tables;
  return (
    <>
      <PageHero crumbs={[{ name: 'Mortgages', href: '/mortgages' }, { name: p.name, href: `/mortgages/${p.slug}` }]} eyebrow={p.badge} title={p.title} capsule={p.capsule} aside={<FigurePanel card={card} />}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            {p.cta}
          </Link>
          <Link href={`/${tool.base}/${tool.slug}`} className="btn btn-ghost">
            {tool.name}
          </Link>
        </div>
      </PageHero>
      <Section title={first.title} intro={first.intro}>
        <FigureTable table={first} />
      </Section>
      <Section tone="mist" title="Good to know before you apply">
        <Points points={p.points} />
        {p.sources && <OfficialSources sources={p.sources} label="Official pages behind this guide:" />}
      </Section>
      {rest.map((t) => (
        <Section key={t.title} title={t.title} intro={t.intro}>
          <FigureTable table={t} />
        </Section>
      ))}
      {slug === 'islamic-home-finance' && (
        <Section title="Islamic banks side by side">
          <RateTable banks={BANKS.filter((b) => b.type === 'Islamic')} />
        </Section>
      )}
      {slug === 'non-resident-dubai' && (
        <Section title="Choose where you live" intro="Costs in your currency, the papers to collect, and the money and tax rules at home.">
          <LinkGrid cols={4} links={COUNTRIES.map((x) => ({ title: x.name, href: `/mortgages/${NR}${x.slug}` }))} />
        </Section>
      )}
      <Section tone="mist" title={tool.name} intro={tool.capsule}>
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug={p.calc} />
        </div>
      </Section>
      <Section title="Questions people ask">
        <div className="max-w-3xl">
          <FaqList faqs={p.faqs} />
        </div>
      </Section>
      <Section tone="mist" title="Read next">
        <LinkGrid links={relatedTo(slug).map((r) => ({ title: r.name, body: r.card, href: `/mortgages/${r.slug}` }))} />
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FinancialProduct',
          name: p.name,
          description: p.capsule,
          provider: { '@id': `${SITE.url}/#org` },
          areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
          url: `${SITE.url}/mortgages/${p.slug}`,
        }}
      />
    </>
  );
}

function CountryPage({ slug, c }: { slug: string; c: Country }) {
  const table = countryTable(c);
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Mortgages', href: '/mortgages' },
          { name: 'Living abroad', href: '/mortgages/non-resident-dubai' },
          { name: c.name, href: `/mortgages/${slug}` },
        ]}
        eyebrow={`Non-resident · ${c.name}`}
        title={`Dubai mortgages from ${c.place}: what it costs and what you need at home`}
        capsule={countryOpening(c)}
        aside={<FigurePanel card={countryCard(c)} />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Ask which banks fit me
          </Link>
          <Link href="/calculators/non-resident-rental-coverage" className="btn btn-ghost">
            Rental coverage calculator
          </Link>
        </div>
      </PageHero>

      <Section title={table.title} intro={table.intro}>
        <FigureTable table={table} />
      </Section>

      <Section tone="mist" title={`Money and tax rules in ${c.place}`}>
        <Points points={c.home} />
        {c.sources.length > 0 && <OfficialSources sources={c.sources} label={`Official pages, read in ${longDate(CHECKED).replace(/^\d+ /, '')}. Rules change, so ask a tax adviser at home before you buy.`} />}
      </Section>

      <Section title={`Papers to collect in ${c.place}`}>
        <Points points={[['If you are employed', `${c.salaried}.`], ['If you own a business', `${c.selfEmp}.`], [`Credit report: ${c.bureau}`, c.credit]]} />
      </Section>

      <Section tone="mist" title="Banks that lend to buyers abroad" intro="Which countries each one accepts is decided case by case." action={{ label: 'Compare all eight', href: '/mortgages/non-resident-dubai' }}>
        <ul className="flex flex-wrap gap-3">
          {LEND_ABROAD.map((b) => (
            <li key={b.key}>
              <Link href={`/rates/${b.slug}`} aria-label={b.name}><BankLogo bank={b} /></Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Questions people ask">
        <div className="max-w-3xl">
          <FaqList faqs={countryFaqs(c)} />
        </div>
      </Section>

      <Section tone="mist" title="Compare with other countries">
        <LinkGrid cols={4} links={c.near.map((s) => COUNTRIES.find((x) => x.slug === s)!).map((x) => ({ title: x.name, href: `/mortgages/${NR}${x.slug}` }))} />
      </Section>
      <CtaBand title={`Planning to buy from ${c.place}?`} />
    </>
  );
}
