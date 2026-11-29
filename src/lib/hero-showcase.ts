export type HeroScene = {
  index: string;
  label: string;
  location: string;
  mandate: string;
  href: string;
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
};

export const HERO_SCENES: readonly HeroScene[] = [
  {
    index: '01',
    label: 'Waterfront Villa',
    location: 'Palm & Jumeirah Bay',
    mandate: 'Resident mortgages · CBUAE up to 80% / 85% LTV',
    href: '/mortgages/uae-residents',
    src: '/images/dubai-waterfront-3344.webp',
    srcSet: '/images/dubai-waterfront-1280.webp 1280w, /images/dubai-waterfront-1672.webp 1672w, /images/dubai-waterfront-3344.webp 3344w',
    width: 3344,
    height: 1882,
    alt: 'Concept architectural residence overlooking the Dubai skyline across calm water',
  },
  {
    index: '02',
    label: 'Marina Horizon',
    location: 'Dubai Marina & Harbour',
    mandate: 'Non-resident & overseas documentation · 25 country guides',
    href: '/mortgages/non-resident-dubai',
    src: '/images/marina-evening-2752.webp',
    srcSet: '/images/marina-evening.webp 1376w, /images/marina-evening-2752.webp 2752w',
    width: 2752,
    height: 1536,
    alt: 'Concept evening view over Dubai Marina towers from a private terrace',
  },
  {
    index: '03',
    label: 'Transfer Desk',
    location: 'DLD Trustee & Closing',
    mandate: 'Valuation, Final Offer Letter & trustee cheque execution',
    href: '/guides/complete-dld-trustee-transfer-day-checklist',
    src: '/images/guide-transfer-day-2752.webp',
    srcSet: '/images/guide-transfer-day.webp 1376w, /images/guide-transfer-day-2752.webp 2752w',
    width: 2752,
    height: 1536,
    alt: 'Concept boardroom overlooking Palm Jumeirah prepared for property transfer completion',
  },
] as const;

export function computeScrollProgress(scrollY: number, scrollHeight: number, viewportHeight: number): number {
  const max = scrollHeight - viewportHeight;
  if (!Number.isFinite(max) || max <= 0 || !Number.isFinite(scrollY)) return 0;
  return Math.min(1, Math.max(0, scrollY / max));
}

export function nextSceneIndex(current: number, total: number, step: 1 | -1 = 1): number {
  if (!Number.isFinite(total) || total <= 0) return 0;
  return (((current + step) % total) + total) % total;
}

export function buildHeroDossier(eibor3m: number) {
  const safeEibor = Number.isFinite(eibor3m) ? eibor3m : 4.21;

  return {
    eiborFormatted: `${safeEibor.toFixed(2)}%`,
    residentMaxLtv: '80%',
    nationalMaxLtv: '85%',
    maxDbr: '50%',
  };
}

export function interpolateCount(target: number, progress: number): number {
  if (!Number.isFinite(target) || target <= 0) return 0;
  if (!Number.isFinite(progress) || progress <= 0) return 0;
  if (progress >= 1) return Math.round(target);
  const eased = 1 - Math.pow(1 - progress, 3);
  return Math.round(target * eased);
}

/** Native 4.1K–5.1K Dubai daylight photography used by the home hero crossfade. */
export type MorningScene = {
  id: string;
  code: string;
  label: string;
  labelAr: string;
  maxW: number;
  maxH: number;
  base: string;
  alt: string;
};

export const MORNING_SCENES: readonly MorningScene[] = [
  {
    id: 'downtown-dubai',
    code: '01',
    label: 'Downtown Dubai',
    labelAr: 'وسط مدينة دبي',
    maxW: 4140,
    maxH: 2329,
    base: '/images/hero-morning-01',
    alt: 'Bright morning daylight aerial view of Downtown Dubai, Burj Khalifa, and clear blue skies',
  },
  {
    id: 'luxury-villas',
    code: '02',
    label: 'Dubai Residences',
    labelAr: 'الفلل السكنية في دبي',
    maxW: 5120,
    maxH: 2880,
    base: '/images/hero-morning-02',
    alt: 'Sunlit morning architectural photograph of a modern white Dubai residence with palms and turquoise pool',
  },
  {
    id: 'dubai-marina',
    code: '03',
    label: 'Dubai Marina',
    labelAr: 'مرسى دبي',
    maxW: 5120,
    maxH: 2880,
    base: '/images/hero-morning-03',
    alt: 'Crisp morning sunlight over Dubai Marina waterfront residences, yachts, and timber promenade',
  },
  {
    id: 'palm-jumeirah',
    code: '04',
    label: 'Palm Jumeirah',
    labelAr: 'نخلة جميرا',
    maxW: 4500,
    maxH: 2531,
    base: '/images/hero-morning-04',
    alt: 'Clear morning view from Palm Jumeirah across turquoise Gulf waters toward Dubai Harbour',
  },
] as const;

export function buildSrcSet(scene: MorningScene, ext: 'avif' | 'webp'): string {
  return `${scene.base}-1280.${ext} 1280w, ${scene.base}-2048.${ext} 2048w, ${scene.base}-3840.${ext} 3840w, ${scene.base}-max.${ext} ${scene.maxW}w`;
}
