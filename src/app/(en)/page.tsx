import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { JsonLd } from '@/components/ui';
import { HOME_COPY } from '@/data/home-copy';
import { TRENDING_UAE_KEYWORDS, pdfCatalogSchema, speakablePageSchema } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: { absolute: 'Mortgage Broker in Dubai & UAE | Compare 24 Banks | Betterway Mortgages' },
  description:
    'Independent mortgage broker in Dubai. Compare home loans and Islamic home finance from 24 UAE banks, get pre-approved and see every fee before you sign. No broker fee to you.',
  keywords: TRENDING_UAE_KEYWORDS,
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Make UAE banks compete for you | Betterway Mortgages',
    description:
      'Independent mortgage broker in Dubai with 15+ years of UAE home-finance experience. One application to 24 licensed banks, conventional and Islamic. No broker fee to you.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Betterway Mortgages: make UAE banks compete for you' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Make UAE banks compete for you | Betterway Mortgages',
    description: 'Independent Dubai mortgage broker. 24 licensed UAE banks, one application, no broker fee to you.',
    images: ['/og.png'],
  },
  alternates: {
    canonical: '/',
    languages: {
      'en-AE': '/',
      'ar-AE': '/ar',
      ru: '/ru',
      'zh-Hans': '/zh',
      fr: '/fr',
      es: '/es',
      'x-default': '/',
    },
  },
};

export default function Home() {
  return (
    <>
      <HomeExperience />
      <JsonLd
        data={speakablePageSchema(
          '/',
          'Mortgage Broker in Dubai & UAE | Compare 24 Banks | Betterway Mortgages',
          HOME_COPY.en.hero.sub,
        )}
      />
      <JsonLd data={pdfCatalogSchema()} />
    </>
  );
}
