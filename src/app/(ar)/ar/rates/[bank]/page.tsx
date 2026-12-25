import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArHero, ArSection } from '@/components/ar';
import { BankCard, BankTable, MarketCard, TermSheet, TermSources } from '@/components/BankTerms';
import { bankOf, noTerms, PUBLISHED, shortTerm, similar, termsOf } from '@/lib/bank-terms';
import Calculator from '@/components/calc/Calculator';
import { RateRequestCard } from '@/components/portal/RequestForms';
import { AR_UI, AR_TYPE } from '@/data/ar';
import { BANKS, type Bank } from '@/data/banks';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => BANKS.map((b) => ({ bank: b.slug }));
const HQ: Record<string, string> = { Dubai: 'دبي', 'Abu Dhabi': 'أبوظبي', Sharjah: 'الشارقة', Ajman: 'عجمان', Fujairah: 'الفجيرة', 'Ras Al Khaimah': 'رأس الخيمة', 'Umm Al Quwain': 'أم القيوين' };

/** سطران في أعلى الصفحة من الشروط المعلنة للبنك نفسه. */
function opening(b: Bank) {
  const t = termsOf(b.key);
  if (!t) {
    const why = noTerms(b.key).why;
    if (why === 'no-loan') return `لم نجد تمويلاً عقارياً على موقع ${b.ar} في الإمارات عند مراجعتنا. ابدأ بالبنوك أدناه التي تعلن شروطها.`;
    if (why === 'no-figures') return `${b.ar} شركة تمويل مرخصة من المصرف المركزي وليست بنكاً، ولا يذكر موقعها حداً للدخل أو الرسوم. اسأل أولاً إن كانت تستقبل طلبات جديدة.`;
    return `لم تتأكد لدينا الشروط الحالية لدى ${b.ar}، لذلك لا نعرض أرقاماً له. هذه إجابات ${PUBLISHED.banks} بنكاً آخر لتقارن بها ما يعرضه عليك.`;
  }
  const say = (label: string, value: string | null) => (value ? `${label}: ${value}.` : '');
  const intro = t.partOf ? `${b.ar} هو الجانب الإسلامي من ${bankOf(termsOf(t.partOf)!).ar} وليس بنكاً مستقلاً.` : t.apart ? `تبدأ صفحة ${b.ar} بتمويل المنازل في الهند، فاسأل أولاً إن كان يموّل المنزل الذي تريده في الإمارات.` : '';
  return [intro, say('أقل دخل شهري', shortTerm(t, 'income', 'ar')), say('المشترون المقيمون في الخارج', shortTerm(t, 'abroad', 'ar')), say('عقارات على الخارطة', shortTerm(t, 'offPlan', 'ar')), say('رسوم الترتيب والتقييم لتمويل 1.5 مليون درهم', shortTerm(t, 'cost', 'ar')), say('مبلغ التمويل', shortTerm(t, 'loan', 'ar'))]
    .filter(Boolean)
    .slice(0, intro ? 4 : 3)
    .join(' ');
}
const heading = (b: Bank) => (termsOf(b.key) ? `تمويل عقاري من ${b.ar}: الشروط والرسوم` : `تمويل عقاري من ${b.ar}: ما الذي تسأل عنه`);
const find = (s: string) => BANKS.find((b) => b.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ bank: string }> }): Promise<Metadata> {
  const b = find((await params).bank);
  if (!b) return {};
  const [title, description] = [fitTitle(heading(b)), fitDescription(opening(b))];
  return { title, description, alternates: { canonical: `/ar/rates/${b.slug}`, languages: hreflang(`/ar/rates/${b.slug}`, { 'en-AE': `/rates/${b.slug}` }) }, openGraph: pageOg(title, description, `/ar/rates/${b.slug}`) };
}

export default async function Page({ params }: { params: Promise<{ bank: string }> }) {
  const b = find((await params).bank);
  if (!b) notFound();
  const t = termsOf(b.key);
  const beside = similar(b.key).map(bankOf);
  return (
    <>
      <ArHero
        crumbs={[
          [AR_UI.rates, '/ar#rates'],
          [b.ar, `/ar/rates/${b.slug}`],
        ]}
        eyebrow={`${AR_TYPE[b.type]} · ${HQ[b.hq]}`}
        title={heading(b)}
        capsule={opening(b)}
        aside={t ? <BankCard terms={t} lang="ar" /> : <MarketCard bank={b} lang="ar" />}
        en={`/rates/${b.slug}`}
      />
      {t && (
        <ArSection title={`شروط ${b.ar}`}>
          <TermSheet terms={t} lang="ar" />
          <TermSources terms={[t]} lang="ar" />
        </ArSection>
      )}
      <ArSection title={t && !t.apart ? `${b.ar} إلى جانب بنوك أخرى` : 'بنوك تعلن شروطها'}>
        <BankTable banks={t && !t.apart ? [b, ...beside] : beside} terms={termsOf} current={b.key} lang="ar" />
      </ArSection>
      <ArSection title="اطلب عرضك المكتوب">
        <div className="max-w-3xl">
          <RateRequestCard bank={t || noTerms(b.key).why === 'closed' ? b.ar : undefined} lang="ar" />
        </div>
      </ArSection>
      <ArSection tone="mist" title="قدّر قسطك الشهري">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="mortgage-calculator" lang="ar" />
        </div>
      </ArSection>
    </>
  );
}
