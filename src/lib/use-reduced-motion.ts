'use client';
import { useSyncExternalStore } from 'react';

// Hydration-safe replacement for motion's useReducedMotion. motion reads the media query during
// the first client render, so reduced-motion visitors got markup that differed from the static
// HTML and React threw the whole page away (error #418). This hook returns false while hydrating,
// then the real preference on the next render.
const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
