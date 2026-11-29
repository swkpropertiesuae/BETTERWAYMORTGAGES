import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { JsonLd } from '@/components/ui';
import { HOME_COPY } from '@/data/home-copy';
import { TRENDING_UAE_KEYWORDS, pdfCatalogSchema, speakablePageSchema } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Stop Overpaying for Your UAE Mortgage | Betterway Mortgages',
  description:
    'Find your best UAE mortgage rate: 24 banks compete for your file, fast pre-approval and ex-bankers who handle everything to the keys. AED 0 advisory fee.',
  keywords: TRENDING_UAE_KEYWORDS,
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
          'Stop Overpaying for Your UAE Mortgage | Betterway Mortgages',
          HOME_COPY.en.hero.sub,
        )}
      />
      <JsonLd data={pdfCatalogSchema()} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HOME_COPY.en.faq.items.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
    </>
  );
}
