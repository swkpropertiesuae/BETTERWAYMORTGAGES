import type { Metadata } from 'next';
import Link from 'next/link';
import HomeExperience from '@/components/home/HomeExperience';
import { AR_PRODUCTS } from '@/data/ar';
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

/** Every Arabic page, by topic. The Arabic menu, breadcrumbs and chat link to these ids, and most of the pages have no other index. */
const DIRECTORY: { id: string; title: string; wide?: boolean; links: { title: string; href: string }[] }[] = [
  {
    id: 'mortgages',
    title: 'حلول التمويل العقاري',
    links: Object.keys(AR_PRODUCTS).map((s) => ({ title: PRODUCTS.find((p) => p.slug === s)!.ar, href: `/ar/mortgages/${s}` })),
  },
  {
    id: 'calculators',
    title: 'حاسبات التمويل العقاري',
    links: AR_CALCS.map((s) => ({ title: TOOLS.find((t) => t.slug === s)!.ar, href: `/ar/calculators/${s}` })),
  },
  {
    id: 'rates',
    title: `دليل البنوك: ${BANKS.length} بنكاً إماراتياً`,
    wide: true,
    links: BANKS.map((b) => ({ title: b.ar, href: `/ar/rates/${b.slug}` })),
  },
  {
    id: 'areas',
    title: 'أبرز مجتمعات التملك الحر',
    wide: true,
    links: AR_COMMUNITIES.map((s) => COMMUNITIES.find((c) => c.slug === s)!).map((c) => ({
      title: c.ar ?? c.name,
      href: `/ar/areas/${c.emirate}/${c.slug}`,
    })),
  },
];

export default function Page() {
  return (
    <div dir="rtl">
      <HomeExperience
        directory={
          <nav aria-label="دليل الصفحات العربية" className="mt-16 grid gap-x-14 gap-y-12 border-t border-[#e4dfd5] pt-12 lg:grid-cols-2">
            {DIRECTORY.map((g) => (
              <div key={g.id} id={g.id}>
                <h3 className="font-display text-[19px] font-bold text-[#070e1a]">{g.title}</h3>
                <ul className={`mt-3 grid gap-x-6 ${g.wide ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="flex min-h-11 items-center text-[14.5px] leading-snug text-[#3d4654] underline-offset-4 hover:text-[#0e6954] hover:underline">
                        {l.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        }
      />
    </div>
  );
}
