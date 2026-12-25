import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArHero, ArSection, ArLinks } from '@/components/ar';
import { AreaPriceCard, AreaPriceTable, CashBreakdown, PriceSource } from '@/components/AreaPrices';
import { Points } from '@/components/BankTerms';
import { FaqList } from '@/components/ui';
import { FigurePanel, FigureTable } from '@/components/MortgageFigures';
import Calculator from '@/components/calc/Calculator';
import { AR_UI, AR_STOCK } from '@/data/ar';
import { COMMUNITIES, AR_COMMUNITIES, EMIRATES, communityBy } from '@/data/communities';
import { arArea, arDevelopers, arProjects, arSimilar } from '@/lib/ar-areas';
import { areaPlaces, homeCost } from '@/lib/area-costs';
import { money } from '@/lib/bank-terms';
import { latestTable, villaCard, villaTable, VILLA_SOURCE } from '@/lib/villa-prices';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () =>
  AR_COMMUNITIES.map((s) => COMMUNITIES.find((c) => c.slug === s)!).map((c) => ({ emirate: c.emirate, community: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ emirate: string; community: string }> }): Promise<Metadata> {
  const { emirate, community } = await params;
  const c = communityBy(emirate, community);
  if (!c || !AR_COMMUNITIES.includes(c.slug)) return {};
  const a = arArea(c);
  const path = `/ar/areas/${emirate}/${community}`;
  const [title, description] = [fitTitle(a.title), fitDescription(a.capsule)];
  return { title, description, alternates: { canonical: path, languages: hreflang(path, { 'en-AE': `/areas/${emirate}/${community}` }) }, openGraph: pageOg(title, description, path) };
}

export default async function Page({ params }: { params: Promise<{ emirate: string; community: string }> }) {
  const { emirate, community } = await params;
  const c = communityBy(emirate, community);
  if (!c || !AR_COMMUNITIES.includes(c.slug)) notFound();
  const { name, lead, groups, heading, capsule, points, faqs, table } = arArea(c);
  const flats = areaPlaces(c.slug);
  const cost = lead && homeCost(lead.price);
  const projects = arProjects(c);
  const latest = latestTable(c.slug, `أحدث المبيعات المسجلة في ${name}`, 'ar');
  return (
    <>
      <ArHero
        crumbs={[
          [AR_UI.areas, '/ar#areas'],
          [name, `/ar/areas/${emirate}/${community}`],
        ]}
        eyebrow={`${EMIRATES[c.emirate].ar} · ${AR_STOCK[c.stock]} · ${arDevelopers(c)}`}
        title={heading}
        capsule={capsule}
        aside={lead?.flat ? <AreaPriceCard place={lead.flat} lang="ar" label={name} /> : lead?.villa ? <FigurePanel card={villaCard(lead.villa, name, 'ar')} /> : table && <FigurePanel card={{ label: `الدفعة الأولى لمسكن بسعر ${table.rows[0].name}`, value: table.rows[0].cells[0].split(' (')[0], meta: 'مثال للوافد المقيم في مسكنه الأول', rows: [['دفعة المواطن', table.rows[0].cells[1].split(' (')[0]], ['القسط الشهري', table.rows[0].cells[2]], ['الدخل المطلوب شهرياً', table.rows[0].cells[3]]] }} />}
        en={`/areas/${emirate}/${community}`}
      />
      {flats.length > 0 && (
        <ArSection id="prices" title={`أسعار الشقق في ${name}`}>
          <AreaPriceTable places={flats} lang="ar" label={name} />
          <PriceSource url={flats[0].url} lang="ar" />
        </ArSection>
      )}
      {groups.length > 0 && (
        <ArSection id={flats.length ? 'villas' : 'prices'} title={`أسعار الفلل والتاون هاوس في ${name}`}>
          <FigureTable table={villaTable(c.slug, `أسعار الفلل في ${name}`, 'ar')} />
          <PriceSource url={VILLA_SOURCE.url} lang="ar" method={false} />
        </ArSection>
      )}
      {table && (
        <ArSection title={table.title}>
          <p className="-mt-4 mb-6 max-w-3xl text-[16px] leading-loose text-slate">{table.intro}</p>
          <FigureTable table={table} />
        </ArSection>
      )}
      <ArSection title={`قبل أن تشتري في ${name}`}>
        <Points points={points} />
      </ArSection>
      {lead && (
        <ArSection title={`أين يذهب النقد عند شراء مسكن بسعر ${money(Math.round(lead.price / 100) * 100, 'ar')}`}>
          <div className="max-w-3xl">
            <CashBreakdown price={lead.price} lang="ar" />
          </div>
        </ArSection>
      )}
      {latest.rows.length > 0 && (
        <ArSection title={latest.title}>
          <FigureTable table={latest} />
        </ArSection>
      )}
      <ArSection title="ضع أرقامك أنت">
        {c.emirate !== 'dubai' && <p className="-mt-4 mb-6 max-w-3xl text-[16px] leading-loose text-slate">القسط والدفعة الأولى صحيحان لكل الإمارات. أما رسوم النقل والتسجيل في الحاسبة فهي رسوم دبي، فلا تعتمد عليها في {EMIRATES[c.emirate].ar}.</p>}
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="mortgage-calculator" lang="ar" {...(lead && cost ? { initial: { price: Math.round(lead.price / 50_000) * 50_000, down: cost.downPct } } : {})} />
        </div>
      </ArSection>
      {projects.length > 0 && (
        <ArSection title={`مشاريع في ${name} (صفحات بالإنجليزية)`}>
          <ArLinks links={projects} />
        </ArSection>
      )}
      <ArSection title={`أسئلة عن الشراء في ${name}`}>
        <div className="max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
      </ArSection>
      <ArSection title={lead ? 'مناطق بأسعار قريبة' : 'مناطق أخرى'}>
        <ArLinks links={arSimilar(c)} />
      </ArSection>
    </>
  );
}
