import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArHero, ArSection, ArLinks } from '@/components/ar';
import { Points } from '@/components/BankTerms';
import { FaqList } from '@/components/ui';
import { FigurePanel, FigureTable, OfficialSources } from '@/components/MortgageFigures';
import Calculator from '@/components/calc/Calculator';
import { AR_PRODUCTS, AR_UI } from '@/data/ar';
import { PRODUCTS } from '@/data/products';
import { AR_CALCS } from '@/data/tools';
import { figures, relatedTo } from '@/lib/mortgage-figures';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(AR_PRODUCTS).map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = AR_PRODUCTS[slug];
  return a ? { title: fitTitle(a.title), description: fitDescription(a.capsule), alternates: { canonical: `/ar/mortgages/${slug}`, languages: hreflang(`/ar/mortgages/${slug}`, { 'en-AE': `/mortgages/${slug}` }) }, openGraph: pageOg(fitTitle(a.title), fitDescription(a.capsule), `/ar/mortgages/${slug}`) } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = AR_PRODUCTS[slug];
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!a || !p) notFound();
  const { card, tables } = figures(slug, 'ar');
  const [first, ...rest] = tables;
  const next = [...relatedTo(slug).map((x) => x.slug), ...Object.keys(AR_PRODUCTS)].filter((s, i, all) => s !== slug && AR_PRODUCTS[s] && all.indexOf(s) === i).slice(0, 4);
  return (
    <>
      <ArHero crumbs={[[AR_UI.mortgages, '/ar#mortgages'], [p.ar, `/ar/mortgages/${slug}`]]} eyebrow={p.ar} title={a.title} capsule={a.capsule} en={`/mortgages/${slug}`} aside={<FigurePanel card={card} />} />
      <ArSection title={first.title}>
        {first.intro && <p className="-mt-4 mb-6 max-w-3xl text-[16px] leading-loose text-slate">{first.intro}</p>}
        <FigureTable table={first} />
      </ArSection>
      <ArSection title="قبل أن تقدّم">
        <Points points={a.points} />
        {p.sources && <OfficialSources sources={p.sources} label="الصفحات الرسمية التي اعتمدنا عليها:" />}
      </ArSection>
      {rest.map((t) => (
        <ArSection key={t.title} title={t.title}>
          {t.intro && <p className="-mt-4 mb-6 max-w-3xl text-[16px] leading-loose text-slate">{t.intro}</p>}
          <FigureTable table={t} />
        </ArSection>
      ))}
      <ArSection title="احسب أرقامك">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug={AR_CALCS.includes(p.calc) ? p.calc : 'mortgage-calculator'} lang="ar" />
        </div>
      </ArSection>
      <ArSection title="أسئلة شائعة">
        <div className="max-w-3xl">
          <FaqList faqs={a.faqs} />
        </div>
      </ArSection>
      <ArSection title="اقرأ أيضاً">
        <ArLinks links={next.map((s) => ({ title: PRODUCTS.find((x) => x.slug === s)!.ar, href: `/ar/mortgages/${s}` }))} />
      </ArSection>
    </>
  );
}
