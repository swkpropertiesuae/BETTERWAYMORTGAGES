/**
 * Every site photograph, in one place. Rule: one photograph, one role. A photo listed here
 * is used in exactly the place named in `usedIn` and nowhere else; `src/lib/images.test.ts`
 * fails the build if a photo path appears in a second file or a file uses an unlisted photo.
 *
 * To add a photo: drop the encoded files in /public/images, add an entry here, and use the
 * entry (never a literal path) in the component. CSS backgrounds cannot import this file,
 * so their entries carry `css: true` and the path is written once in brand.css.
 *
 * Staff portraits live in src/data/team.ts; bank and developer logos in banks.ts / developers.ts.
 */

export type SitePhoto = {
  /** Path without size suffix or extension, e.g. /images/hero-morning-01 */
  base: string;
  /** Widths available as `${base}-${w}.webp` (and `.avif` where `avif` is true). */
  widths: readonly number[];
  avif?: boolean;
  width: number;
  height: number;
  alt: string;
  usedIn: string;
  /** Where the original came from (free-licence stock unless noted). */
  source?: string;
  css?: true;
};

const P = <T extends Record<string, SitePhoto>>(photos: T) => photos;

export const PHOTOS = P({
  heroBurjTwilight: {
    base: '/images/hero-burj-twilight',
    widths: [1280, 2048, 3840, 7680],
    avif: true,
    width: 7680,
    height: 4320,
    alt: 'Aerial twilight drone panorama of Downtown Dubai and Burj Khalifa glowing in golden dusk light under a cobalt sky',
    usedIn: 'Home hero, the only photograph in it (HERO_PHOTO in src/lib/hero-showcase.ts)',
    source: 'Pexels photo 33687833 (Pexels licence)',
  },
  heroMarinaSunset: {
    base: '/images/hero-marina-sunset',
    widths: [1280, 2048, 3840, 7680],
    avif: true,
    width: 7680,
    height: 4320,
    alt: 'Golden-hour sunset aerial view over Dubai Marina illuminated skyscrapers and waterfront canal reflections',
    usedIn: 'Not in use — retired hero frame (Dubai Marina at sunset), kept for future use',
    source: 'Pexels photo 325193 (Pexels licence)',
  },
  heroMarinaGolden: {
    base: '/images/hero-marina-golden',
    widths: [1280, 2048, 3000],
    avif: true,
    width: 3000,
    height: 2000,
    alt: 'Dubai Marina skyscrapers across the water at golden-hour sunset under a bright sky',
    usedIn: 'Not in use — retired hero frame (Dubai Marina at golden hour), kept for future use',
    source: 'Pexels photo 1619569 (Pexels licence)',
  },
  heroBurjSilhouette: {
    base: '/images/hero-burj-silhouette',
    widths: [1280, 2048, 3840, 7680],
    avif: true,
    width: 7680,
    height: 5120,
    alt: 'Burj Khalifa and the Downtown Dubai skyline silhouetted against a glowing orange sunset sky',
    usedIn: 'Not in use — retired hero frame (Burj Khalifa silhouette), kept for future use',
    source: 'Pexels photo 19894545 (Pexels licence)',
  },
  heroSkylineReflection: {
    base: '/images/hero-skyline-reflection',
    widths: [1280, 2048, 3840, 5000],
    avif: true,
    width: 5000,
    height: 3333,
    alt: 'Downtown Dubai skyline and Burj Khalifa silhouetted against a golden sunset reflected in the water',
    usedIn: 'Not in use — retired hero frame (Downtown reflection), kept for future use',
    source: 'Pexels photo 2115367 (Pexels licence)',
  },
  heroDowntownNight: {
    base: '/images/hero-downtown-night',
    widths: [1280, 2048, 3840, 7680],
    avif: true,
    width: 7680,
    height: 4320,
    alt: 'Night aerial drone view of Sheikh Zayed Road golden light trails and Downtown Dubai illuminated skyline',
    usedIn: 'Not in use — retired night frame (Sheikh Zayed Road), kept for future use',
    source: 'Pexels photo 31356410 (Pexels licence)',
  },
  heroMuseumNight: {
    base: '/images/hero-museum-night',
    widths: [1280, 2048, 3840, 7680],
    avif: true,
    width: 7680,
    height: 4320,
    alt: 'Museum of the Future illuminated Arabic calligraphy and Emirates Towers against the night sky along DIFC',
    usedIn: 'Not in use — retired night frame (Museum of the Future), kept for future use',
    source: 'Pexels photo 14292166 (Pexels licence)',
  },
  heroHarbourNight: {
    base: '/images/hero-harbour-night',
    widths: [1280, 2048, 3840, 7680],
    avif: true,
    width: 7680,
    height: 4320,
    alt: 'Blue-hour night aerial view over Dubai Marina harbour yachts and illuminated coastal skyline',
    usedIn: 'Not in use — retired night frame (Dubai Harbour), kept for future use',
    source: 'Pexels photo 13398528 (Pexels licence)',
  },
  aboutResidence: {
    base: '/images/hero-morning-02',
    widths: [1280, 2048, 3840],
    avif: true,
    width: 5120,
    height: 2880,
    alt: 'Modern white Dubai villa with palms and a turquoise pool in morning light',
    usedIn: 'Not in use — the About us header shows the directors now; kept for future use',
  },
  homeAdvisory: {
    base: '/images/conference-room',
    widths: [1280, 2560, 4000],
    avif: true,
    width: 4000,
    height: 2856,
    alt: 'Modern conference room with a long timber table and a view of the city',
    usedIn: 'Home, “Why Betterway” (src/components/home/HomeExperience.tsx)',
    source: 'Pexels photo 34823908 (Pexels licence)',
  },
  conciergeInterior: {
    base: '/images/penthouse-living',
    widths: [1280, 2560, 3840, 5472],
    avif: true,
    width: 5472,
    height: 3648,
    alt: 'Luxury apartment living room with floor-to-ceiling windows over the city skyline',
    usedIn: 'BetterClose concierge page (src/app/(en)/concierge/page.tsx)',
    source: 'Pexels photo 13201477 (Pexels licence)',
  },
  underwritersNight: {
    base: '/images/downtown-night',
    widths: [1280, 2560, 3840, 5760],
    avif: true,
    width: 5760,
    height: 3840,
    alt: 'Downtown Dubai and the Burj Khalifa lit up at night',
    usedIn: 'Not in use — the Our team header shows the team now; kept for future use',
    source: 'Pexels photo 33338662 (Pexels licence)',
  },
  homeStepsBand: {
    base: '/images/marina-towers',
    widths: [1280, 2560, 3840, 7680],
    avif: true,
    width: 8604,
    height: 5694,
    alt: 'Dubai Marina towers above the waterfront on a clear day',
    usedIn: 'Spare dark photo band, on no page now (.holo-section--photo in src/app/brand.css)',
    source: 'Pexels photo 30416576 (Pexels licence)',
    css: true,
  },
  pageMasthead: {
    base: '/images/page-masthead-night',
    widths: [1280, 2560, 3840, 6000],
    avif: true,
    width: 6000,
    height: 4000,
    alt: 'Illuminated night aerial panorama of Sheikh Zayed Road and DIFC skyscrapers in Dubai',
    usedIn: 'Not in use — inner pages have a plain navy ground now; kept for future use',
    source: 'Pexels photo 35295989 (Pexels licence)',
  },
});

export type PhotoId = keyof typeof PHOTOS;

/** `srcSet` for one format, e.g. srcSetOf(PHOTOS.homeAdvisory, 'webp'). */
export const srcSetOf = (p: SitePhoto, ext: 'webp' | 'avif' = 'webp') =>
  p.widths.map((w) => `${p.base}-${w}.${ext} ${w}w`).join(', ');

/** Plain `src` fallback: the widest WebP up to 2560px, so browsers without srcset never pull an 8K file. */
export const srcOf = (p: SitePhoto) => `${p.base}-${p.widths.filter((w) => w <= 2560).pop() ?? p.widths[0]}.webp`;

export const ALL_PHOTOS: readonly SitePhoto[] = Object.values(PHOTOS);
