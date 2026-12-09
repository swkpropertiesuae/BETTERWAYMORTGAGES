import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { JsonLd } from '@/components/ui';
import { HOME_COPY } from '@/data/home-copy';
import { speakablePageSchema } from '@/lib/seo-schema';
import { fitTitle, fitDescription, hreflang } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Prêt Immobilier Dubaï & Émirats — 24 Banques Comparées | Betterway Mortgages'),
  description:
    fitDescription('Courtier hypothécaire indépendant à Dubaï : comparez 24 banques agréées aux EAU, calculez vos frais DLD 4 % et simulez en EUR, GBP, USD ou AED.'),
  alternates: {
    canonical: '/fr',
    languages: hreflang('/fr', { 'en-AE': '/', 'ar-AE': '/ar', ru: '/ru', 'zh-Hans': '/zh', fr: '/fr', es: '/es', 'x-default': '/' }),
  },
  openGraph: { type: 'website', siteName: 'Betterway Mortgages', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Betterway Mortgages' }], locale: 'fr_FR', url: '/fr' },
};

export default function FrenchLandingPage() {
  return (
    <>
      <HomeExperience />
      <JsonLd data={speakablePageSchema('/fr', 'Prêt Immobilier Dubaï & Émirats | Betterway Mortgages', HOME_COPY.fr.hero.sub)} />
    </>
  );
}
