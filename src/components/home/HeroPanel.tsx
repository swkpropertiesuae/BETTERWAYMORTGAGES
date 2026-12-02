'use client';

import { useEffect, useRef } from 'react';
import DubaiSkylineArt from '@/components/home/DubaiSkylineArt';

/**
 * Emerald brand panel behind the hero mockups. Adapted from three 21st.dev components and
 * recoloured to the logo palette:
 * - Spotlight (kevingirelli): a soft light and a lit edge ring that follow the pointer.
 * - Border Beam Panel (Motiq, MIT): a mint and a gold comet orbiting the border; the angular
 *   speed is sprung, so it winds up on hover and coasts back.
 * - Interactive Grid (balick): cells light up under the pointer and fade out behind it.
 *
 * The pointer is tracked on the whole visual (the mockups sit on top of the panel), and every
 * effect writes CSS variables or a single attribute, so nothing re-renders per frame. Touch
 * skips the pointer effects; reduced motion parks the beam and disables the trail.
 */
const CELL = 36;
const IDLE = 22; // deg/s, about 16 s per lap
const HOVER = 120;

export default function HeroPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const grid = gridRef.current;
    const host = panel?.parentElement;
    if (!panel || !grid || !host) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Interactive grid: build the cells once per size, light them imperatively.
    let cols = 0;
    let cells: SVGRectElement[] = [];
    let lit: SVGRectElement | null = null;
    const build = () => {
      const { width, height } = panel.getBoundingClientRect();
      cols = Math.ceil(width / CELL);
      const rows = Math.ceil(height / CELL);
      const ns = 'http://www.w3.org/2000/svg';
      grid.replaceChildren();
      cells = [];
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const rect = document.createElementNS(ns, 'rect');
          rect.setAttribute('x', String(c * CELL));
          rect.setAttribute('y', String(r * CELL));
          rect.setAttribute('width', String(CELL));
          rect.setAttribute('height', String(CELL));
          grid.appendChild(rect);
          cells.push(rect);
        }
      lit = null;
    };
    const ro = new ResizeObserver(build);
    ro.observe(panel);

    // --- Border beam: sprung angular velocity.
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

    // --- Pointer: spotlight position, grid cell, skyline parallax.
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const { clientX, clientY } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const b = panel.getBoundingClientRect();
        const x = clientX - b.left, y = clientY - b.top;
        panel.style.setProperty('--spot-x', `${x}px`);
        panel.style.setProperty('--spot-y', `${y}px`);
        panel.style.setProperty('--tilt-x', `${((x / b.width) - 0.5).toFixed(3)}`);
        panel.style.setProperty('--tilt-y', `${((y / b.height) - 0.5).toFixed(3)}`);
        panel.dataset.hover = 'true';
        if (reduce) return;
        const c = Math.floor(x / CELL), r = Math.floor(y / CELL);
        const next = c >= 0 && r >= 0 && c < cols ? cells[r * cols + c] ?? null : null;
        if (next !== lit) {
          lit?.removeAttribute('data-on');
          next?.setAttribute('data-on', '');
          lit = next;
        }
      });
    };
    const onEnter = (e: PointerEvent) => { if (e.pointerType !== 'touch') target = HOVER; };
    const onLeave = () => {
      target = IDLE;
      delete panel.dataset.hover;
      lit?.removeAttribute('data-on');
      lit = null;
      panel.style.setProperty('--tilt-x', '0');
      panel.style.setProperty('--tilt-y', '0');
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerenter', onEnter);
    host.addEventListener('pointerleave', onLeave);

    return () => {
      ro.disconnect();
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
    <div ref={panelRef} className="bwh-panel" aria-hidden="true">
      <svg ref={gridRef} className="bwh-panel__grid" />
      <span className="bwh-panel__spot" />
      <DubaiSkylineArt className="bwh-panel__skyline" />
      <span className="bwh-panel__ring" />
      <span className="bwh-panel__beam" />
    </div>
  );
}
