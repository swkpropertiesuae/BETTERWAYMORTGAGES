import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { JsonLd } from '@/components/ui';
import { HOME_COPY } from '@/data/home-copy';
import { speakablePageSchema } from '@/lib/seo-schema';
import { fitTitle, fitDescription, hreflang } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Ипотека в Дубае и ОАЭ — Сравнение 24 банков | Betterway Mortgages'),
  description:
    fitDescription('Независимый ипотечный консалтинг в Дубае: сравнение 24 лицензированных банков ОАЭ, расчёт 50% DBR и 4% DLD в USD, RUB, EUR, GBP и AED.'),
  alternates: {
    canonical: '/ru',
    languages: hreflang('/ru', { 'en-AE': '/', 'ar-AE': '/ar', ru: '/ru', 'zh-Hans': '/zh', fr: '/fr', es: '/es', 'x-default': '/' }),
  },
  openGraph: { type: 'website', siteName: 'Betterway Mortgages', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Betterway Mortgages' }], locale: 'ru_RU', url: '/ru' },
};

export default function RussianLandingPage() {
  return (
    <>
      <HomeExperience />
      <JsonLd data={speakablePageSchema('/ru', 'Ипотека в Дубае и ОАЭ | Betterway Mortgages', HOME_COPY.ru.hero.sub)} />
    </>
  );
}
