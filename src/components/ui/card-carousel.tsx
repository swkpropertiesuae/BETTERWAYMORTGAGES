'use client';
// Multi-card carousel. Controls, indicator and keyboard model adapted from the 21st.dev
// "Snap Carousel" (ddoemonn); the track is native CSS scroll-snap so it swipes on touch,
// scrolls with a trackpad and still works without JavaScript.

import { Children, type ReactNode, useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CardCarousel({
  children,
  label,
  className,
  itemClassName = 'w-[84%] sm:w-[46%] lg:w-[31.5%]',
  prevLabel = 'Previous',
  nextLabel = 'Next',
}: {
  children: ReactNode;
  label: string;
  className?: string;
  itemClassName?: string;
  prevLabel?: string;
  nextLabel?: string;
}) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const hint = useId();

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const x = Math.abs(el.scrollLeft); // RTL scrolls negative
    setProgress(max > 0 ? x / max : 1);
    setEdges({ start: x < 4, end: x > max - 4 });
  }, []);

  useEffect(() => {
    sync();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = (first?.offsetWidth ?? el.clientWidth) + 20;
    const rtl = getComputedStyle(el).direction === 'rtl';
    el.scrollBy({ left: dir * step * (rtl ? -1 : 1), behavior: 'smooth' });
  };

  const btn =
    'grid size-11 cursor-pointer place-items-center rounded-full border border-[#e2e6f0] bg-white/88 text-[#070e1a] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#070e1a] hover:bg-[#070e1a] hover:text-white disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#0e6954]';

  return (
    <div className={cn('w-full', className)}>
      <div
        ref={track}
        onScroll={sync}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        aria-describedby={hint}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        }}
        className="bw-carousel flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 outline-none"
      >
        {slides.map((s, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            className={cn('shrink-0 snap-start', itemClassName)}
          >
            {s}
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-5">
        <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#dedad0]" aria-hidden="true">
          <span
            className="absolute inset-y-0 start-0 rounded-full bg-[#0e6954] transition-[width] duration-300"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} disabled={edges.start} aria-label={prevLabel} className={btn}>
            <ArrowLeft size={17} className="rtl:rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edges.end} aria-label={nextLabel} className={btn}>
            <ArrowRight size={17} className="rtl:rotate-180" />
          </button>
        </div>
      </div>
      <span id={hint} className="sr-only">
        Use the left and right arrow keys to move between {slides.length} items.
      </span>
    </div>
  );
}

export default CardCarousel;
