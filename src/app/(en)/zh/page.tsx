import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { JsonLd } from '@/components/ui';
import { HOME_COPY } from '@/data/home-copy';
import { speakablePageSchema } from '@/lib/seo-schema';
import { fitTitle, fitDescription, hreflang } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('迪拜及阿联酋房贷顾问 — 对比24家持牌银行 | Betterway Mortgages'),
  description:
    fitDescription('迪拜独立房贷顾问：中立对比阿联酋24家持牌银行，支持人民币/美元/英镑/迪拉姆实时换算，透明核算50% DBR与4% DLD过户费用。'),
  alternates: {
    canonical: '/zh',
    languages: hreflang('/zh', { 'en-AE': '/', 'ar-AE': '/ar', ru: '/ru', 'zh-Hans': '/zh', fr: '/fr', es: '/es', 'x-default': '/' }),
  },
  openGraph: { type: 'website', siteName: 'Betterway Mortgages', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Betterway Mortgages' }], locale: 'zh_CN', url: '/zh' },
};

export default function ChineseLandingPage() {
  return (
    <>
      <HomeExperience />
      <JsonLd data={speakablePageSchema('/zh', '迪拜及阿联酋房贷顾问 | Betterway Mortgages', HOME_COPY.zh.hero.sub)} />
    </>
  );
}
