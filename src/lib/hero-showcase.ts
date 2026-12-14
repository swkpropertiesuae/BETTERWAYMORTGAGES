import { PHOTOS } from '@/data/images';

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

/** Ultra-high-resolution (up to 8K / 7680px) iconic Dubai photography for the home hero cinema loop. */
export type MorningScene = {
  id: string;
  code: string;
  label: string;
  labelAr: string;
  maxW: number;
  maxH: number;
  base: string;
  alt: string;
  widths: readonly number[];
};

// Golden-hour frames only: the hero is graded warm and cinematic, never night.
// Frames come from the photo registry, so no hero frame can be reused elsewhere on the site.
export const MORNING_SCENES: readonly MorningScene[] = [
  { id: 'burj-twilight', code: '01', label: 'Burj Khalifa · Golden Hour', labelAr: 'برج خليفة · الساعة الذهبية', photo: PHOTOS.heroBurjTwilight },
  { id: 'marina-sunset', code: '02', label: 'Dubai Marina · Sunset', labelAr: 'مرسى دبي · الغروب', photo: PHOTOS.heroMarinaSunset },
  { id: 'marina-golden', code: '03', label: 'Dubai Marina · Golden Hour', labelAr: 'مرسى دبي · الساعة الذهبية', photo: PHOTOS.heroMarinaGolden },
  { id: 'burj-silhouette', code: '04', label: 'Burj Khalifa · Sunset', labelAr: 'برج خليفة · الغروب', photo: PHOTOS.heroBurjSilhouette },
  { id: 'skyline-reflection', code: '05', label: 'Downtown Dubai · Sunset', labelAr: 'وسط مدينة دبي · الغروب', photo: PHOTOS.heroSkylineReflection },
].map(({ photo, ...s }) => ({ ...s, base: photo.base, alt: photo.alt, maxW: photo.width, maxH: photo.height, widths: photo.widths }));

/**
 * Widest hero file offered to browsers. The photo sits under a colour grade, grain and a scrim, so 2048px reads
 * sharp on a Retina laptop; the 3840/7680 masters (1.4 MB and 6.7 MB in AVIF) cost LCP for no visible gain.
 */
export const HERO_MAX_SRC_W = 2048;

export function buildSrcSet(scene: MorningScene, ext: 'avif' | 'webp', maxW = HERO_MAX_SRC_W): string {
  const widths = scene.widths.filter((w) => w <= maxW);
  return (widths.length ? widths : scene.widths.slice(0, 1)).map((w) => `${scene.base}-${w}.${ext} ${w}w`).join(', ');
}
