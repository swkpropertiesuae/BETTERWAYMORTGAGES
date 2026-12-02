'use client';

import { useRef, type ReactNode } from 'react';

// From 21st.dev "Spotlight Card" (preetsuthar17). Pointer position is written to CSS vars
// instead of React state, so moving the mouse never re-renders the card.
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(184, 145, 79, 0.16)',
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${e.clientX - r.left}px`);
    el.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={move} className={`bw-spot group relative ${className}`} style={{ ['--spot' as string]: spotlightColor }}>
      <div aria-hidden="true" className="bw-spot__glow" />
      {children}
    </div>
  );
}
