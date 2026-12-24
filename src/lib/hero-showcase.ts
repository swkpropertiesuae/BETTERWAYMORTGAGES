import { PHOTOS, type SitePhoto } from '@/data/images';

export function computeScrollProgress(scrollY: number, scrollHeight: number, viewportHeight: number): number {
  const max = scrollHeight - viewportHeight;
  if (!Number.isFinite(max) || max <= 0 || !Number.isFinite(scrollY)) return 0;
  return Math.min(1, Math.max(0, scrollY / max));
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

/** The home hero's one photograph. One picture gives the brand one look; it does not rotate. */
export const HERO_PHOTO: SitePhoto = PHOTOS.heroBurjTwilight;

/**
 * Widest hero file offered to browsers. The photo sits under a colour grade, grain and a scrim, so 2048px reads
 * sharp on a Retina laptop; the 3840/7680 masters (1.4 MB and 6.7 MB in AVIF) cost LCP for no visible gain.
 */
export const HERO_MAX_SRC_W = 2048;

export function buildSrcSet(photo: SitePhoto, ext: 'avif' | 'webp', maxW = HERO_MAX_SRC_W): string {
  const widths = photo.widths.filter((w) => w <= maxW);
  return (widths.length ? widths : photo.widths.slice(0, 1)).map((w) => `${photo.base}-${w}.${ext} ${w}w`).join(', ');
}
