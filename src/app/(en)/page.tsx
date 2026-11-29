import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { JsonLd } from '@/components/ui';
import { HOME_COPY } from '@/data/home-copy';
import { TRENDING_UAE_KEYWORDS, pdfCatalogSchema, speakablePageSchema } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Betterway Mortgages — Make 24 UAE Banks Compete for Your Mortgage',
  description:
    'One application, 24 UAE banks, AED 0 advisory fee. Ex-bankers who get you pre-approved and see you through to the keys — residents, nationals and non-residents.',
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
          'Betterway Mortgages — Make 24 UAE Banks Compete for Your Mortgage',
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
