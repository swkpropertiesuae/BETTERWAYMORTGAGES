import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArHero, ArSection, ArLinks } from '@/components/ar';
import { Points } from '@/components/BankTerms';
import { FigureTable } from '@/components/MortgageFigures';
import { FaqList } from '@/components/ui';
import Calculator from '@/components/calc/Calculator';
import { AR_UI } from '@/data/ar';
import { AR_CALC } from '@/data/ar-calcs';
import { AR_CALCS, toolBy } from '@/data/tools';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => AR_CALCS.map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = AR_CALC[slug];
  if (!a) return {};
  const [title, description, path] = [fitTitle(a.title), fitDescription(a.capsule), `/ar/calculators/${slug}`];
  return { title, description, alternates: { canonical: path, languages: hreflang(path, { 'en-AE': `/calculators/${slug}` }) }, openGraph: pageOg(title, description, path) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = toolBy(slug);
  const a = AR_CALC[slug];
  if (!t || !a) notFound();
  return (
    <>
      <ArHero crumbs={[[AR_UI.calculators, '/ar#calculators'], [t.ar, `/ar/calculators/${slug}`]]} eyebrow={t.ar} title={a.heading} capsule={a.capsule} en={`/calculators/${slug}`} />
      <section id="calculator" className="py-12">
        <div className="wrap">
          <div className="bw-surface p-5 sm:p-8">
            <Calculator slug={slug} lang="ar" />
          </div>
        </div>
      </section>
      <ArSection title="كيف تستفيد من الحاسبة">
        <Points points={a.steps} />
      </ArSection>
      <ArSection title={a.table.title}>
        {a.table.intro && <p className="-mt-4 mb-6 max-w-3xl text-[16px] leading-loose text-slate">{a.table.intro}</p>}
        <FigureTable table={a.table} />
      </ArSection>
      <ArSection title="أسئلة يطرحها المشترون">
        <div className="max-w-3xl">
          <FaqList faqs={a.faqs} />
        </div>
      </ArSection>
      <ArSection title="اقرأ أيضاً">
        <ArLinks links={a.next.map(([title, href]) => ({ title, href }))} />
      </ArSection>
    </>
  );
}
