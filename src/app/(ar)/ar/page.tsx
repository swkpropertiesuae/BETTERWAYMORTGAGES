import type { Metadata } from 'next';
import Link from 'next/link';
import HomeExperience from '@/components/home/HomeExperience';
import { ArSection, ArLinks } from '@/components/ar';
import { AR_UI, AR_STOCK } from '@/data/ar';
import { TOOLS, AR_CALCS } from '@/data/tools';
import { COMMUNITIES, AR_COMMUNITIES } from '@/data/communities';

export const metadata: Metadata = {
  title: 'منظومة التمويل وشراء العقار في دبي والإمارات | بيترواي',
  alternates: { canonical: '/ar', languages: { 'en-AE': '/' } },
};

export default function Page() {
  return (
    <div dir="rtl">
      <HomeExperience
        beforeClose={
          <>
            <ArSection id="calculators" tone="mist" title="حاسبات التمويل العقاري">
              <ArLinks
                links={AR_CALCS.map((s) => ({ title: TOOLS.find((t) => t.slug === s)!.ar, href: `/ar/calculators/${s}` }))}
              />
            </ArSection>

            <ArSection id="areas" title="أبرز مجتمعات التملك الحر">
              <ArLinks
                links={AR_COMMUNITIES.map((s) => COMMUNITIES.find((c) => c.slug === s)!).map((c) => ({
                  title: c.ar ?? c.name,
                  body: `${AR_STOCK[c.stock]} · ${c.devs}`,
                  href: `/ar/areas/${c.emirate}/${c.slug}`,
                }))}
              />
            </ArSection>

            <section className="py-10">
              <div className="wrap text-sm text-[#4a5568]">
                {AR_UI.disclosure}{' '}
                <Link href="/privacy-and-cbuae-disclosure" className="font-semibold text-[#1d3b5c] underline">
                  الإفصاح الكامل
                </Link>
              </div>
            </section>
          </>
        }
      />
    </div>
  );
}
