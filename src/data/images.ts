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
    base: '/images/morning-advisory',
    widths: [1280, 2560],
    width: 2560,
    height: 1920,
    alt: 'Advisory room above Downtown Dubai with the Burj Khalifa in view',
    usedIn: 'Home, “Why Betterway” section (src/components/home/HomeExperience.tsx)',
  },
  conciergeInterior: {
    base: '/images/dubai-interior',
    widths: [1280, 2560],
    width: 2560,
    height: 1440,
    alt: 'Sunlit travertine penthouse interior overlooking the Dubai Marina skyline',
    usedIn: 'BetterClose concierge page (src/app/(en)/concierge/page.tsx)',
  },
  underwritersNight: {
    base: '/images/footer-dubai-night-villa',
    widths: [2560],
    width: 2560,
    height: 1440,
    alt: 'Downtown Dubai and the Burj Khalifa lit up at night',
    usedIn: 'Our underwriters, page header (src/app/(en)/our-underwriters/page.tsx)',
  },
  homeStepsBand: {
    base: '/images/dubai-waterfront',
    widths: [1280, 3344],
    width: 3344,
    height: 1882,
    alt: 'Dubai waterfront residences and marina towers',
    usedIn: 'Home, “How it works” photo band (.holo-section--photo in src/app/brand.css)',
    css: true,
  },
  pageMasthead: {
    base: '/images/morning-difc',
    widths: [1280, 2560],
    width: 2560,
    height: 1429,
    alt: 'DIFC and Downtown Dubai in morning light',
    usedIn: 'Inner-page masthead background, shared by every PageHero (.bw-pagehero in src/app/brand.css)',
    css: true,
  },
});

export type PhotoId = keyof typeof PHOTOS;

/** `srcSet` for one format, e.g. srcSetOf(PHOTOS.homeAdvisory, 'webp'). */
export const srcSetOf = (p: SitePhoto, ext: 'webp' | 'avif' = 'webp') =>
  p.widths.map((w) => `${p.base}-${w}.${ext} ${w}w`).join(', ');

/** Largest WebP, used as the plain `src` fallback. */
export const srcOf = (p: SitePhoto) => `${p.base}-${p.widths[p.widths.length - 1]}.webp`;

export const ALL_PHOTOS: readonly SitePhoto[] = Object.values(PHOTOS);
