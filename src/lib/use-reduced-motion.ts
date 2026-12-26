'use client';
import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (changed: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', changed);
  return () => media.removeEventListener('change', changed);
};

/**
 * True when the visitor asked for less motion. The server cannot know that, so it is false until the page has been
 * matched to the server's HTML, then corrected straight away. The version in `motion/react` answers
 * too early: React finds a different page and throws the server's away (error 418).
 * A piece the server sends out hidden needs the class `bw-enter` too, so that it shows without waiting for the script.
 */
export const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
