import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { JsonLd } from '@/components/ui';
import { HOME_COPY } from '@/data/home-copy';
import { speakablePageSchema } from '@/lib/seo-schema';
import { fitTitle, fitDescription, hreflang } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Hipotecas en Dubái y EAU — Compara 24 Bancos | Betterway Mortgages'),
  description:
    fitDescription('Asesoría hipotecaria independiente en Dubái: compara 24 bancos con licencia en EAU, calcula el 4 % DLD y visualiza cuotas en EUR, USD, GBP o AED.'),
  alternates: {
    canonical: '/es',
    languages: hreflang('/es', { 'en-AE': '/', 'ar-AE': '/ar', ru: '/ru', 'zh-Hans': '/zh', fr: '/fr', es: '/es', 'x-default': '/' }),
  },
  openGraph: { type: 'website', siteName: 'Betterway Mortgages', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Betterway Mortgages' }], locale: 'es_ES', url: '/es' },
};

export default function SpanishLandingPage() {
  return (
    <>
      <HomeExperience />
      <JsonLd data={speakablePageSchema('/es', 'Hipotecas en Dubái y EAU | Betterway Mortgages', HOME_COPY.es.hero.sub)} />
    </>
  );
}
