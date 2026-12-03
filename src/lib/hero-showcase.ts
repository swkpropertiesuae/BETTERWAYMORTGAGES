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
};

// Frames come from the photo registry, so no hero frame can be reused elsewhere on the site.
export const MORNING_SCENES: readonly MorningScene[] = [
  { id: 'burj-al-arab', code: '01', label: 'Burj Al Arab · Jumeirah', labelAr: 'برج العرب · جميرا', photo: PHOTOS.heroBurjAlArab },
  { id: 'downtown-dubai', code: '02', label: 'Burj Khalifa · Downtown', labelAr: 'برج خليفة · وسط مدينة دبي', photo: PHOTOS.heroDowntown },
  { id: 'museum-future', code: '03', label: 'Museum of the Future · DIFC', labelAr: 'متحف المستقبل · مركز دبي المالي', photo: PHOTOS.heroMuseumFuture },
  { id: 'dubai-marina', code: '04', label: 'Dubai Marina · Harbour', labelAr: 'مرسى دبي · هاربر', photo: PHOTOS.heroMarina },
  { id: 'palm-jumeirah', code: '05', label: 'Palm Jumeirah', labelAr: 'نخلة جميرا', photo: PHOTOS.heroPalm },
].map(({ photo, ...s }) => ({ ...s, base: photo.base, alt: photo.alt, maxW: photo.width, maxH: photo.height }));

export function buildSrcSet(scene: MorningScene, ext: 'avif' | 'webp'): string {
  return `${scene.base}-1280.${ext} 1280w, ${scene.base}-2048.${ext} 2048w, ${scene.base}-3840.${ext} 3840w, ${scene.base}-7680.${ext} 7680w`;
}
