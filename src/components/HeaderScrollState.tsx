'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Gives a server-rendered `.bw-header` (the Arabic layout) the same states as the English Header:
 * transparent with light links over the hero at the top of the page on desktop, frosted paper once
 * the page scrolls, below 1200px (where the hero's paper ears are not drawn), or on a page whose
 * first block is not a hero card.
 */
export default function HeaderScrollState() {
  const path = usePathname();
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.bw-header');
    if (!header) return;
    const sync = () => {
      const hero = document.querySelector<HTMLElement>('main .nxh-card');
      const overHero = !!hero && hero.getBoundingClientRect().top + window.scrollY < 48;
      const scrolled = window.innerWidth < 1200 || !overHero || window.scrollY > 12;
      header.dataset.scrolled = scrolled ? 'true' : 'false';
      header.dataset.homeHero = scrolled ? 'false' : 'true';
      header.dataset.darkHero = scrolled ? 'false' : 'true';
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [path]);
  return null;
}
