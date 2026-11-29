import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Building2, ShieldCheck } from 'lucide-react';
import FloatingDeviceMockups from '@/components/home/FloatingDeviceMockups';
import { ArSection, ArLinks } from '@/components/ar';
import Calculator from '@/components/calc/Calculator';
import { AR_PRODUCTS, AR_UI, AR_TYPE, AR_STOCK } from '@/data/ar';
import { PRODUCTS } from '@/data/products';
import { TOOLS, AR_CALCS } from '@/data/tools';
import { BANKS } from '@/data/banks';
import { COMMUNITIES, AR_COMMUNITIES } from '@/data/communities';

const TRUST_LOGOS = ['emirates-nbd', 'fab', 'adcb', 'dib', 'hsbc']
  .map((k) => BANKS.find((b) => b.key === k))
  .filter((b): b is (typeof BANKS)[number] => Boolean(b));

export const metadata: Metadata = {
  title: 'منظومة التمويل وشراء العقار في دبي والإمارات | بيترواي',
  alternates: { canonical: '/ar', languages: { 'en-AE': '/' } },
};

export default function Page() {
  return (
    <div className="bg-white">
      {/* Light corporate RTL hero (matches English home hero) */}
      <section className="bwh pt-14 lg:pt-20" dir="rtl" aria-labelledby="ar-hero-title">
        <div className="bwh-bg" aria-hidden="true" />
        <div className="holo-hero__inner">
          <div className="grid min-w-0 items-center gap-14 lg:grid-cols-[1fr_1.08fr] lg:gap-8 xl:gap-12">
            <div className="min-w-0 max-w-[640px]">
              <span className="bw-hero-chip">
                <span className="bw-live-dot" aria-hidden="true" />
                24 بنكاً مرخصاً في الإمارات · استشارة مستقلة
              </span>
              <h1 id="ar-hero-title" className="bwh-title mt-7 !leading-[1.2] !tracking-normal">
                تمويل عقاري مؤسسي مُهيكل في الإمارات عبر 24 بنكاً مرخصاً.
              </h1>
              <p className="mt-6 max-w-xl text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[#4a5568]">
                قارن فترات التثبيت وهوامش الإيبور ورسوم دائرة الأراضي والأملاك (4%) وسقف الاستقطاع (50%) بوضوح تام مع
                مستشارينا في دبي قبل توقيع عقد البيع.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/get-started" className="homy-btn !h-[52px] !px-6">
                  <span>تقييم القدرة التمويلية خلال دقيقة</span>
                  <span className="homy-btn__disc" aria-hidden="true">
                    <ArrowLeft size={14} strokeWidth={2.2} />
                  </span>
                </Link>
                <a
                  href="#calculators"
                  className="inline-flex h-[52px] items-center gap-2 rounded-[12px] border border-[#d6dce5] bg-white px-5 text-sm font-semibold text-[#070e1a] shadow-[0_1px_2px_rgba(7,14,26,0.06)] transition hover:border-[#070e1a]/40 hover:shadow-[0_8px_24px_-12px_rgba(7,14,26,0.25)]"
                >
                  <Building2 size={15} className="text-[#b08a2e]" />
                  <span>احسب الدفعة ورسوم 4% DLD</span>
                </a>
              </div>

              {/* Trust row: lender logos + CBUAE statutory caps */}
              <div className="mt-10 border-t border-[#e3e7ee] pt-7">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <div className="flex -space-x-2 space-x-reverse">
                    {TRUST_LOGOS.map((b) => (
                      <span key={b.key} className="bwh-logo" title={b.ar}>
                        <img src={b.logo} alt={b.ar} />
                      </span>
                    ))}
                  </div>
                  <p className="text-[13px] leading-snug text-[#4a5568]">
                    <b className="font-semibold text-[#070e1a]">24</b> بنكاً تقليدياً وإسلامياً مرخصاً في الإمارات
                  </p>
                </div>
                <dl className="mt-6 grid grid-cols-3 gap-4 max-sm:grid-cols-1 max-sm:gap-3">
                  {[
                    ['50%', 'الحد الأقصى لنسبة عبء الدين (DBR)'],
                    ['80% / 85%', 'سقف التمويل للمسكن الأول (مقيم / مواطن)'],
                    ['0 درهم', 'رسوم الاستشارة الأولية'],
                  ].map(([figure, caption]) => (
                    <div key={figure} className="min-w-0">
                      <dt className="num font-display text-[22px] font-bold tracking-tight text-[#070e1a]" dir="ltr" style={{ textAlign: 'right' }}>
                        {figure}
                      </dt>
                      <dd className="mt-1 text-[12px] leading-snug text-[#5b6675]">{caption}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <p className="mt-6 flex items-start gap-2 text-[11.5px] leading-relaxed text-[#6b7686]">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#0e6954]" />
                <span>{AR_UI.disclosure}</span>
              </p>
            </div>

            <div className="min-w-0 w-full">
              <FloatingDeviceMockups />
            </div>
          </div>
        </div>
      </section>

      <ArSection id="mortgages" title={AR_UI.mortgages}>
        <ArLinks
          links={Object.keys(AR_PRODUCTS).map((s) => ({
            title: PRODUCTS.find((p) => p.slug === s)!.ar,
            body: AR_PRODUCTS[s].points[0],
            href: `/ar/mortgages/${s}`,
          }))}
        />
      </ArSection>

      <ArSection id="calculators" tone="mist" title="حاسبة التمويل والتكاليف المقدمة">
        <div className="rounded-[20px] border border-[#e3e7ee] bg-white p-5 sm:p-8">
          <Calculator slug="mortgage-calculator" lang="ar" />
        </div>
        <div className="mt-8">
          <ArLinks
            links={AR_CALCS.map((s) => ({ title: TOOLS.find((t) => t.slug === s)!.ar, href: `/ar/calculators/${s}` }))}
          />
        </div>
      </ArSection>

      <ArSection id="rates" title="دليل 24 بنكاً في دولة الإمارات">
        <ArLinks
          links={BANKS.map((b) => ({
            title: b.ar,
            body: `${AR_TYPE[b.type]} · ${b.hq}`,
            href: `/ar/rates/${b.slug}`,
          }))}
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

      <section className="bg-white py-10">
        <div className="wrap text-sm text-[#4a5568]">
          {AR_UI.disclosure}{' '}
          <Link href="/privacy-and-cbuae-disclosure" className="font-semibold text-[#0e6954] underline">
            الإفصاح الكامل
          </Link>
        </div>
      </section>
    </div>
  );
}
