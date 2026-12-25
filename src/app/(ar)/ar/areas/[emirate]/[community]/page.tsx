import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArHero, ArSection, ArFacts, ArLinks } from '@/components/ar';
import Calculator from '@/components/calc/Calculator';
import { AR_UI, AR_STOCK } from '@/data/ar';
import { COMMUNITIES, AR_COMMUNITIES, EMIRATES, communityBy } from '@/data/communities';
import { AreaPriceCard, AreaPriceTable, CashBreakdown, PriceSource, aedN, near } from '@/components/AreaPrices';
import { areaPlaces, homeCost, longDate, PRICE_SOURCE } from '@/lib/area-costs';
import { ILLUSTRATIVE_RATE } from '@/lib/math';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () =>
  AR_COMMUNITIES.map((s) => COMMUNITIES.find((c) => c.slug === s)!).map((c) => ({ emirate: c.emirate, community: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ emirate: string; community: string }> }): Promise<Metadata> {
  const { emirate, community } = await params;
  const c = communityBy(emirate, community);
  if (!c) return {};
  const name = c.ar ?? c.name;
  const place = areaPlaces(c.slug)[0];
  const path = `/ar/areas/${emirate}/${community}`;
  const title = fitTitle(place ? `التمويل العقاري في ${name}: الأسعار والقسط الشهري` : `دليل التمويل العقاري في ${name} — ضوابط التملك الحر والتكاليف`);
  const description = fitDescription(
    place
      ? `سعر الشقة المعتاد في ${name} هو ${aedN(place.price)}. اطلع على الدفعة الأولى والرسوم والقسط الشهري والدخل المطلوب، من واقع المبيعات المسجلة.`
      : `الشراء بالتمويل العقاري في ${name} (${EMIRATES[c.emirate].ar}): نسبة التمويل المتاحة، والرسوم، وأبرز المطورين، مع حاسبة لميزانيتك.`,
  );
  return { title, description, alternates: { canonical: path, languages: hreflang(path, { 'en-AE': `/areas/${emirate}/${community}` }) }, openGraph: pageOg(title, description, path) };
}

export default async function Page({ params }: { params: Promise<{ emirate: string; community: string }> }) {
  const { emirate, community } = await params;
  const c = communityBy(emirate, community);
  if (!c || !AR_COMMUNITIES.includes(c.slug)) notFound();
  const name = c.ar ?? c.name;
  const e = EMIRATES[c.emirate];
  const places = areaPlaces(c.slug);
  const place = places[0];
  const cost = place && homeCost(place.price);
  return (
    <>
      <ArHero
        crumbs={[
          [AR_UI.areas, '/ar#areas'],
          [name, `/ar/areas/${emirate}/${community}`],
        ]}
        eyebrow={`${e.ar} · ${AR_STOCK[c.stock]}`}
        title={place ? `الشراء بالتمويل العقاري في ${name}: كم يكلف فعلاً؟` : `الشراء بالتمويل العقاري في ${name}: ضوابط التملك الحر وتكاليف التسجيل`}
        capsule={
          place
            ? `بيعت الشقة المعتادة في ${name} بسعر ${aedN(place.price)} خلال 12 شهراً حتى ${longDate(PRICE_SOURCE.through, 'ar')}. يحتاج المقيم الوافد الذي يشتري مسكنه الأول بهذا السعر إلى نحو ${near(cost.cash.total)} نقداً شاملة الرسوم، ثم يدفع نحو ${near(cost.monthly)} شهرياً بنسبة مثال ${ILLUSTRATIVE_RATE}%.`
            : `تُعد منطقة ${name} من مناطق التملك الحر المعتمدة في ${e.ar} (${AR_STOCK[c.stock]}) وتضم مشاريع لمطورين من بينهم ${c.devs}. تخضع العقارات الجاهزة لسقوف التمويل الصادرة عن مصرف الإمارات المركزي (حتى 80% للمقيمين الوافدين و85% للمواطنين للمسكن الأول حتى 5 ملايين درهم) بشرط التقييم العقاري المعتمد وعدم تجاوز نسبة عبء الدين 50%.`
        }
        aside={place ? <AreaPriceCard place={place} lang="ar" label={name} /> : undefined}
        en={`/areas/${emirate}/${community}`}
      />
      {place && (
        <ArSection id="prices" title={`أسعار المساكن في ${name}`}>
          <AreaPriceTable places={places} lang="ar" label={name} />
          <PriceSource url={place.url} lang="ar" />
        </ArSection>
      )}
      {place && (
        <ArSection tone="mist" title="أين يذهب المبلغ النقدي؟">
          <div className="max-w-3xl">
            <CashBreakdown price={place.price} lang="ar" />
          </div>
        </ArSection>
      )}
      <ArSection title="ملخص المجتمع والضوابط التنظيمية">
        <ArFacts
          facts={[
            ['الإمارة', e.ar],
            ['نوع العقارات', AR_STOCK[c.stock]],
            ['أبرز المطورين', c.devs],
            ['تمويل المسكن الأول (وافد)', 'حتى 80%'],
            ['تمويل المسكن الأول (مواطن)', 'حتى 85%'],
            ['سقف عبء الدين', '50%'],
          ]}
        />
      </ArSection>
      <ArSection tone="mist" title="احسب القسط والرسوم المقدمة">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="mortgage-calculator" lang="ar" {...(place ? { initial: { price: Math.round(place.price / 50_000) * 50_000, down: cost.downPct } } : {})} />
        </div>
      </ArSection>
      <ArSection title="مجتمعات سكنية أخرى">
        <ArLinks
          links={AR_COMMUNITIES.filter((s) => s !== c.slug)
            .slice(0, 8)
            .map((s) => COMMUNITIES.find((x) => x.slug === s)!)
            .map((x) => ({ title: x.ar ?? x.name, body: `${AR_STOCK[x.stock]} · ${x.devs}`, href: `/ar/areas/${x.emirate}/${x.slug}` }))}
        />
      </ArSection>
    </>
  );
}
