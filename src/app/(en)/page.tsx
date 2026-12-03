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
