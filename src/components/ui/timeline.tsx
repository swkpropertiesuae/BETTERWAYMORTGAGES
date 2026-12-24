'use client';
// Adapted from the 21st.dev / Aceternity "Timeline": sticky stage titles with a beam that
// fills as the reader scrolls. Recoloured to brand (emerald → brass) and given numbered stages.

import { motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

export interface TimelineEntry {
  title: string;
  kicker?: string;
  content: ReactNode;
}

export function Timeline({ data }: { data: TimelineEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const measure = () => setHeight(el.getBoundingClientRect().height);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 20%', 'end 60%'] });
  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  return (
    <div className="w-full" ref={containerRef}>
      <div ref={ref} className="relative">
        {data.map((item, index) => (
          <div key={item.title} className="flex justify-start pt-9 first:pt-2 md:gap-10 md:pt-14 md:first:pt-4">
            <div className="sticky top-32 z-20 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
              <div className="absolute start-1 grid h-10 w-10 place-items-center rounded-full border border-[#e4dfd5] bg-[#f6f4ef]">
                <span className="num text-[12px] font-bold text-[#0e6954]">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="hidden md:block md:ps-20">
                {item.kicker && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a5812]">{item.kicker}</p>
                )}
                <h3 className="mt-1 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#070e1a]">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="relative w-full ps-14 md:ps-4">
              <div className="md:hidden">
                {item.kicker && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a5812]">{item.kicker}</p>
                )}
                <h3 className="mb-3 mt-1 font-display text-[21px] leading-tight font-bold tracking-[-0.02em] text-[#070e1a]">{item.title}</h3>
              </div>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{ height: `${height}px` }}
          className="absolute start-[23px] top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,transparent_0%,#e4dfd5_10%,#e4dfd5_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-[#d7b158] via-[#0e6954] to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

export default Timeline;
