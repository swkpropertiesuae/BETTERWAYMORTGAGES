'use client';

import type React from 'react';
import { useEffect, useRef } from 'react';

interface GradientBackgroundProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * "Bloom Field" mesh gradient (21st.dev community gradients), recoloured to the Betterway logo:
 * one radial blob per colour anchored at its own point over a solid navy backdrop, plus film grain.
 *
 * Animated from a requestAnimationFrame clock. Every modulation is exactly 0 at t = 0
 * (sin(ph * k + p) - sin(p)), so nothing snaps when motion starts; values are not rounded,
 * so the drift never steps. Each blob's phase is a static hash of the seed and its index.
 * Pauses off-screen and in hidden tabs; static under prefers-reduced-motion.
 */

const BACKDROP = '#070e1a'; // logo wordmark navy

// Logo palette: emerald gradient of the "b", its mint highlight, the gold coin.
const BLOBS = [
  { rgb: [6, 94, 73], alpha: 0.95, x: 67.04, y: 45.93, r: 76.1 }, // deep emerald #065E49
  { rgb: [29, 240, 182], alpha: 0.26, x: 35.47, y: 65.92, r: 48.1 }, // mint #1DF0B6
  { rgb: [14, 158, 119], alpha: 0.6, x: 48.33, y: 20.11, r: 67 }, // emerald #0E9E77
  { rgb: [215, 177, 88], alpha: 0.42, x: 80.81, y: 88.03, r: 41.1 }, // coin gold #D7B158
] as const;

const SEED = 174074637;
const SPEED = 1; // speed 100%
const AMT = 1; // motionAmount 100%
const DIR = 1; // not reversed

// Static per-blob phases (hash evaluated once, never animated).
const phase = (n: number) => {
  const v = Math.sin(SEED * 0.000013 + n * 12.9898) * 43758.5453;
  return (v - Math.floor(v)) * Math.PI * 2;
};
const PHASES = BLOBS.map((_, i) => [phase(i * 2 + 1), phase(i * 2 + 2)] as const);

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

// Same falloff as the source CSS: 1 → .844 → .5 → .156 → 0 across 0, ¼, ½, ¾, 1 of the radius.
const blob = (b: (typeof BLOBS)[number], x: number, y: number) => {
  const [r, g, bl] = b.rgb;
  const c = (a: number) => `rgba(${r}, ${g}, ${bl}, ${(a * b.alpha).toFixed(4)})`;
  const s = (k: number) => `${(b.r * k).toFixed(3)}%`;
  return `radial-gradient(circle at ${x.toFixed(3)}% ${y.toFixed(3)}%, ${c(1)} 0%, ${c(0.844)} ${s(0.25)}, ${c(0.5)} ${s(0.5)}, ${c(0.156)} ${s(0.75)}, ${c(0)} ${s(1)})`;
};

const frameImage = (t: number) => {
  const ph = t * SPEED;
  const spin = ph * DIR;
  const layers = BLOBS.map((b, i) => {
    const [p, p2] = PHASES[i];
    const x = b.x + (Math.sin(spin * 0.55 + p) - Math.sin(p)) * 14 * AMT;
    const y = b.y + (Math.sin(spin * 0.43 + p2) - Math.sin(p2)) * 14 * AMT;
    return blob(b, x, y);
  });
  return [GRAIN, ...layers].join(', ');
};

const STATIC_IMAGE = frameImage(0);

export function GradientBackground({ children, className = '' }: GradientBackgroundProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let visible = true;
    let elapsed = 0; // seconds of motion actually shown, so pauses resume smoothly
    let last = 0;

    const loop = (now: number) => {
      if (last) elapsed += Math.min((now - last) / 1000, 0.1);
      last = now;
      el.style.backgroundImage = frameImage(elapsed);
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      const run = visible && !document.hidden;
      if (run && !frame) {
        last = 0;
        frame = requestAnimationFrame(loop);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div className={`relative min-h-screen w-full overflow-hidden ${className}`}>
      <div
        ref={layerRef}
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: BACKDROP,
          backgroundImage: STATIC_IMAGE,
          backgroundSize: '120px 120px, auto, auto, auto, auto',
          backgroundBlendMode: 'overlay, normal, normal, normal, normal',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
