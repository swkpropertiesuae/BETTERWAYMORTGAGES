'use client';

import { useEffect, useRef } from 'react';
import MortgageCardHolder from '@/components/home/MortgageCardHolder';

/**
 * Emerald brand panel behind the hero mockups, holding the mortgage card holder.
 * Ambient effects adapted from 21st.dev and recoloured to the logo palette:
 * - Spotlight (kevingirelli): a soft light and a lit edge ring that follow the pointer.
 * - Border Beam Panel (Motiq, MIT): a mint and a gold comet orbiting the border; the angular
 *   speed is sprung, so it winds up on hover and coasts back.
 * Effects write CSS variables only; the loop pauses off-screen; reduced motion parks the beam.
 */
const IDLE = 22; // deg/s, about 16 s per lap
const HOVER = 120;

export default function HeroPanel({ lang }: { lang: 'en' | 'ar' }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const host = panel?.parentElement;
    if (!panel || !host) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let angle = 330; // first comet starts on the visible top edge
    let speed = IDLE, v = 0, target = IDLE;
    let raf = 0, last = 0, visible = true;
    const paint = () => panel.style.setProperty('--beam-a', `${(angle % 360).toFixed(2)}deg`);
    paint();
    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      v += (30 * (target - speed) - 11 * v) * dt;
      speed += v * dt;
      angle += speed * dt;
      paint();
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      const run = !reduce && visible && !document.hidden;
      if (run && !raf) { last = 0; raf = requestAnimationFrame(loop); }
      else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(panel);
    document.addEventListener('visibilitychange', sync);
    sync();

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const { clientX, clientY } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const b = panel.getBoundingClientRect();
        panel.style.setProperty('--spot-x', `${clientX - b.left}px`);
        panel.style.setProperty('--spot-y', `${clientY - b.top}px`);
        panel.dataset.hover = 'true';
      });
    };
    const onEnter = (e: PointerEvent) => { if (e.pointerType !== 'touch') target = HOVER; };
    const onLeave = () => { target = IDLE; delete panel.dataset.hover; };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerenter', onEnter);
    host.addEventListener('pointerleave', onLeave);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', sync);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerenter', onEnter);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={panelRef} className="bwh-panel">
      <span className="bwh-panel__spot" aria-hidden="true" />
      <MortgageCardHolder lang={lang} />
      <span className="bwh-panel__ring" aria-hidden="true" />
      <span className="bwh-panel__beam" aria-hidden="true" />
    </div>
  );
}
