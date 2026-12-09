import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { ArSection, ArLinks } from '@/components/ar';
import { AR_PRODUCTS, AR_STOCK, AR_TYPE } from '@/data/ar';
import { PRODUCTS } from '@/data/products';
import { BANKS } from '@/data/banks';
import { TOOLS, AR_CALCS } from '@/data/tools';
import { COMMUNITIES, AR_COMMUNITIES } from '@/data/communities';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('منظومة التمويل وشراء العقار في دبي والإمارات | بيترواي'),
  description: fitDescription('وسيط تمويل عقاري مستقل في دبي: قارن عروض 24 بنكاً إماراتياً تقليدياً وإسلامياً، واحصل على موافقة مبدئية مع رسوم وساطة 0 درهم.'),
  alternates: { canonical: '/ar', languages: hreflang('/ar', { 'en-AE': '/', ru: '/ru', 'zh-Hans': '/zh', fr: '/fr', es: '/es', 'x-default': '/' }) }, openGraph: pageOg(fitTitle('منظومة التمويل وشراء العقار في دبي والإمارات | بيترواي'), fitDescription('وسيط تمويل عقاري مستقل في دبي: قارن عروض 24 بنكاً إماراتياً تقليدياً وإسلامياً، واحصل على موافقة مبدئية مع رسوم وساطة 0 درهم.'), '/ar'),
};

export default function Page() {
  return (
    <div dir="rtl">
      <HomeExperience
        beforeFinal={
          <>
            <ArSection id="mortgages" title="حلول التمويل العقاري">
              <ArLinks
                links={Object.keys(AR_PRODUCTS).map((s) => ({ title: PRODUCTS.find((p) => p.slug === s)!.ar, href: `/ar/mortgages/${s}` }))}
              />
            </ArSection>

            <ArSection id="rates" tone="mist" title="دليل البنوك: 24 بنكاً إماراتياً">
              <ArLinks
                links={BANKS.map((b) => ({ title: b.ar, body: `${AR_TYPE[b.type]}`, href: `/ar/rates/${b.slug}` }))}
              />
            </ArSection>

            <ArSection id="calculators" title="حاسبات التمويل العقاري">
              <ArLinks
                links={AR_CALCS.map((s) => ({ title: TOOLS.find((t) => t.slug === s)!.ar, href: `/ar/calculators/${s}` }))}
              />
            </ArSection>

            <ArSection id="areas" tone="mist" title="أبرز مجتمعات التملك الحر">
              <ArLinks
                links={AR_COMMUNITIES.map((s) => COMMUNITIES.find((c) => c.slug === s)!).map((c) => ({
                  title: c.ar ?? c.name,
                  body: `${AR_STOCK[c.stock]} · ${c.devs}`,
                  href: `/ar/areas/${c.emirate}/${c.slug}`,
                }))}
              />
            </ArSection>
          </>
        }
      />
    </div>
  );
}
