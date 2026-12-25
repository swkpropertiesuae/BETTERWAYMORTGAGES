import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArHero, ArLinks, ArSection } from '@/components/ar';
import { BankCard, BankTable, MarketCard, Points, TermSheet, TermSources } from '@/components/BankTerms';
import { FigureTable } from '@/components/MortgageFigures';
import { FaqList } from '@/components/ui';
import { RateRequestCard } from '@/components/portal/RequestForms';
import { AR_UI, AR_TYPE } from '@/data/ar';
import { BANKS } from '@/data/banks';
import { arBank } from '@/lib/ar-banks';
import { bankOf, noTerms, similar, termsOf } from '@/lib/bank-terms';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => BANKS.map((b) => ({ bank: b.slug }));
const HQ: Record<string, string> = { Dubai: 'دبي', 'Abu Dhabi': 'أبوظبي', Sharjah: 'الشارقة', Ajman: 'عجمان', Fujairah: 'الفجيرة', 'Ras Al Khaimah': 'رأس الخيمة', 'Umm Al Quwain': 'أم القيوين' };
const find = (s: string) => BANKS.find((b) => b.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ bank: string }> }): Promise<Metadata> {
  const b = find((await params).bank);
  if (!b) return {};
  const { heading, capsule } = arBank(b);
  const [title, description] = [fitTitle(heading), fitDescription(capsule)];
  return { title, description, alternates: { canonical: `/ar/rates/${b.slug}`, languages: hreflang(`/ar/rates/${b.slug}`, { 'en-AE': `/rates/${b.slug}` }) }, openGraph: pageOg(title, description, `/ar/rates/${b.slug}`) };
}

export default async function Page({ params }: { params: Promise<{ bank: string }> }) {
  const b = find((await params).bank);
  if (!b) notFound();
  const { t, heading, capsule, points, table, place, faqs, site } = arBank(b);
  const beside = similar(b.key).map(bankOf);
  // Citi lists no home loan and Amlak may not take new ones, so their pages do not promise an offer from them.
  const offers = Boolean(t) || noTerms(b.key).why === 'closed';
  return (
    <>
      <ArHero
        crumbs={[
          [AR_UI.rates, '/ar#rates'],
          [b.ar, `/ar/rates/${b.slug}`],
        ]}
        eyebrow={`${AR_TYPE[b.type]} · ${HQ[b.hq]}`}
        title={heading}
        capsule={capsule}
        aside={t ? <BankCard terms={t} lang="ar" /> : <MarketCard bank={b} lang="ar" />}
        en={`/rates/${b.slug}`}
      />
      {t && (
        <ArSection title={`شروط ${b.ar}`}>
          <TermSheet terms={t} lang="ar" />
          <TermSources terms={[t]} lang="ar" />
        </ArSection>
      )}
      <ArSection title={t ? `ما يميز ${b.ar}` : offers ? `أسئلة تطرحها على ${b.ar}` : 'قبل أن تختار جهة التمويل'}>
        <Points points={points} />
        {site && (
          <p className="bw-note mt-6">
            الموقع الرسمي: <a href={site} rel="noopener" className="underline underline-offset-2 hover:text-teal">{b.ar}</a>
          </p>
        )}
      </ArSection>
      {table && (
        <ArSection title={table.title}>
          <FigureTable table={table} />
        </ArSection>
      )}
      <ArSection title={t && !t.apart ? `${b.ar} إلى جانب بنوك أخرى` : 'بنوك تعلن شروطها'}>
        {place && <p className="-mt-4 mb-6 max-w-3xl text-[16px] leading-loose text-slate">{place}</p>}
        <BankTable banks={t && !t.apart ? [b, ...beside] : beside} terms={termsOf} current={b.key} lang="ar" />
      </ArSection>
      <ArSection title="اطلب عرضك المكتوب">
        <div className="max-w-3xl">
          <RateRequestCard bank={offers ? b.ar : undefined} lang="ar" />
        </div>
      </ArSection>
      {faqs.length > 0 && (
        <ArSection title={`أسئلة عن ${b.ar}`}>
          <div className="max-w-3xl">
            <FaqList faqs={faqs} />
          </div>
        </ArSection>
      )}
      <ArSection title="اقرأ أيضاً">
        <ArLinks
          links={[
            ...(b.type === 'Conventional' ? [] : [{ title: 'الإجارة والمرابحة ببساطة', href: '/ar/mortgages/islamic-home-finance' }]),
            { title: 'ما تكلفة نقل تمويلك إلى بنك آخر؟', href: '/ar/mortgages/mortgage-buyout-refinance' },
            { title: 'كم تقترض على راتبك؟', href: '/ar/calculators/dbr-borrowing-power' },
            { title: 'القسط والنقد المطلوب', href: '/ar/calculators/mortgage-calculator' },
          ]}
        />
      </ArSection>
    </>
  );
}
