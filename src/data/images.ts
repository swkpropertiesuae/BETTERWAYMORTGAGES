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
  heroDowntown: {
    base: '/images/hero-morning-01',
    widths: [1280, 2048, 3840],
    avif: true,
    width: 4140,
    height: 2329,
    alt: 'Bright morning daylight aerial view of Downtown Dubai, Burj Khalifa, and clear blue skies',
    usedIn: 'Home hero, frame 1 (src/components/home/HomeHero.tsx)',
  },
  heroMarina: {
    base: '/images/hero-morning-03',
    widths: [1280, 2048, 3840],
    avif: true,
    width: 5120,
    height: 2880,
    alt: 'Crisp morning sunlight over Dubai Marina waterfront residences, yachts, and timber promenade',
    usedIn: 'Home hero, frame 2',
  },
  heroPalm: {
    base: '/images/hero-morning-04',
    widths: [1280, 2048, 3840],
    avif: true,
    width: 4500,
    height: 2531,
    alt: 'Clear morning view from Palm Jumeirah across turquoise Gulf waters toward Dubai Harbour',
    usedIn: 'Home hero, frame 3',
  },
  aboutResidence: {
    base: '/images/hero-morning-02',
    widths: [1280, 2048, 3840],
    avif: true,
    width: 5120,
    height: 2880,
    alt: 'Modern white Dubai villa with palms and a turquoise pool in morning light',
    usedIn: 'About us, page header (src/app/(en)/about-us/page.tsx)',
  },
  homeAdvisory: {
    base: '/images/conference-room',
    widths: [1280, 2560, 4000],
    avif: true,
    width: 4000,
    height: 2856,
    alt: 'Modern conference room with a long timber table and a view of the city',
    usedIn: 'Home, “Why Betterway” section (src/components/home/HomeExperience.tsx)',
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
    usedIn: 'Our underwriters, page header (src/app/(en)/our-underwriters/page.tsx)',
    source: 'Pexels photo 33338662 (Pexels licence)',
  },
  homeStepsBand: {
    base: '/images/marina-towers',
    widths: [1280, 2560, 3840, 7680],
    avif: true,
    width: 8604,
    height: 5694,
    alt: 'Dubai Marina towers above the waterfront on a clear day',
    usedIn: 'Home, “How it works” photo band (.holo-section--photo in src/app/brand.css)',
    source: 'Pexels photo 30416576 (Pexels licence)',
    css: true,
  },
  pageMasthead: {
    base: '/images/downtown-day',
    widths: [1280, 2560, 3840, 6000],
    avif: true,
    width: 6000,
    height: 4000,
    alt: 'Downtown Dubai skyline with the Burj Khalifa on a bright day',
    usedIn: 'Inner-page masthead background, shared by every PageHero (.bw-pagehero in src/app/brand.css)',
    source: 'Pexels photo 34218532 (Pexels licence)',
    css: true,
  },
});

export type PhotoId = keyof typeof PHOTOS;

/** `srcSet` for one format, e.g. srcSetOf(PHOTOS.homeAdvisory, 'webp'). */
export const srcSetOf = (p: SitePhoto, ext: 'webp' | 'avif' = 'webp') =>
  p.widths.map((w) => `${p.base}-${w}.${ext} ${w}w`).join(', ');

/** Plain `src` fallback: the widest WebP up to 2560px, so browsers without srcset never pull an 8K file. */
export const srcOf = (p: SitePhoto) => `${p.base}-${p.widths.filter((w) => w <= 2560).pop() ?? p.widths[0]}.webp`;

export const ALL_PHOTOS: readonly SitePhoto[] = Object.values(PHOTOS);
