import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArHero, ArSection, ArFacts, ArLinks } from '@/components/ar';
import Calculator from '@/components/calc/Calculator';
import { RateRequestCard } from '@/components/portal/RequestForms';
import { AR_UI, AR_TYPE } from '@/data/ar';
import { BANKS } from '@/data/banks';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => BANKS.map((b) => ({ bank: b.slug }));
const describe = (name: string) => fitDescription(`قدّم على تمويل عقاري من ${name} عبر بيترواي وقارن عرضه مع بقية البنوك الإماراتية، مع حاسبة للقسط الشهري ودون رسوم استشارة.`);
const find = (s: string) => BANKS.find((b) => b.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ bank: string }> }): Promise<Metadata> {
  const b = find((await params).bank);
  return b
    ? {
        title: fitTitle(`تمويل عقاري من ${b.ar} — احصل على عرضك عبر بيترواي`),
        description: describe(b.ar),
        alternates: { canonical: `/ar/rates/${b.slug}`, languages: hreflang(`/ar/rates/${b.slug}`, { 'en-AE': `/rates/${b.slug}` }) }, openGraph: pageOg(fitTitle(`تمويل عقاري من ${b.ar} — احصل على عرضك عبر بيترواي`), describe(b.ar), `/ar/rates/${b.slug}`),
      }
    : {};
}

export default async function Page({ params }: { params: Promise<{ bank: string }> }) {
  const b = find((await params).bank);
  if (!b) notFound();
  return (
    <>
      <ArHero
        crumbs={[
          [AR_UI.rates, '/ar#rates'],
          [b.ar, `/ar/rates/${b.slug}`],
        ]}
        eyebrow={`${AR_TYPE[b.type]} · ${b.ar}`}
        title={`تريد تمويلاً من ${b.ar}؟ احصل عليه عبرنا.`}
        capsule={`${b.ar} واحد من 24 بنكاً مرخصاً ضمن شبكتنا. قدّم عبر بيترواي ونقارن ملفك مع كل البنوك الأخرى أيضاً — البنك نفسه إن كان الأفضل، أو بنك أفضل إن لم يكن. رسوم استشارة 0 درهم.`}
        en={`/rates/${b.slug}`}
      />
      <section className="wrap py-10 lg:py-14" dir="rtl">
        <div className="max-w-3xl">
          <RateRequestCard bank={b.ar} lang="ar" />
        </div>
      </section>
      <ArSection title="الإطار التنظيمي وضوابط المصرف المركزي">
        <ArFacts
          facts={[
            ['هيكل التمويل', AR_TYPE[b.type]],
            ['المقر الرئيسي', b.hq],
            ['الجهة الرقابية', 'CBUAE'],
            ['سقف تمويل المسكن الأول (وافد)', '80%'],
            ['سقف تمويل المسكن الأول (مواطن)', '85%'],
            ['الحد الأقصى لعبء الدين', '50%'],
          ]}
        />
      </ArSection>
      <ArSection tone="mist" title="قدّر قسطك الشهري">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="mortgage-calculator" lang="ar" />
        </div>
      </ArSection>
      <ArSection title="بنوك أخرى ضمن شبكتنا">
        <ArLinks
          links={BANKS.filter((x) => x.slug !== b.slug && x.type === b.type)
            .slice(0, 4)
            .map((x) => ({ title: x.ar, body: `${AR_TYPE[x.type]} · ${x.hq}`, href: `/ar/rates/${x.slug}` }))}
        />
      </ArSection>
    </>
  );
}
