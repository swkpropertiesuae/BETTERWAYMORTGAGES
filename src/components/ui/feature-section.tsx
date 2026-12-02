'use client';
// Adapted from the 21st.dev "Feature Section" block (karaui). Vertical tab list beside a
// cross-fading visual panel, autoplaying with a progress rail that pauses on hover/focus.
// Re-skinned to Betterway tokens: paper surfaces, navy active state, emerald rail.

import { Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useInView, useMotionValue } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export interface FeatureSectionItem {
  id: string;
  title: string;
  description: ReactNode;
  icon?: ReactNode;
  /** What the visual panel shows while this feature is active. */
  visual: ReactNode;
}

export interface FeatureSectionProps {
  features: FeatureSectionItem[];
  autoplay?: boolean;
  /** Milliseconds per feature. */
  interval?: number;
  visualClassName?: string;
  className?: string;
  label?: string;
  pauseLabel?: string;
  playLabel?: string;
}

export function FeatureSection({
  features,
  autoplay = true,
  interval = 9000,
  visualClassName,
  className,
  label = 'Features',
  pauseLabel = 'Pause',
  playLabel = 'Play',
}: FeatureSectionProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const [active, setActive] = useState(features[0]?.id ?? '');
  const [dir, setDir] = useState<1 | -1>(1);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const progress = useMotionValue(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(0, features.findIndex((f) => f.id === active));

  const select = useCallback(
    (index: number) => {
      const target = features[(index + features.length) % features.length];
      if (!target) return;
      setDir(index >= activeIndex ? 1 : -1);
      progress.set(0);
      setActive(target.id);
    },
    [features, activeIndex, progress],
  );

  const running = autoplay && !reduce && !stopped && !hovered && !focused && inView && features.length > 1;

  const selectRef = useRef(select);
  selectRef.current = select;
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = progress.get() + (now - last) / interval;
      last = now;
      if (next >= 1) selectRef.current(activeIndex + 1);
      else progress.set(next);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, interval, progress, activeIndex]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const map: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: features.length - 1,
    };
    if (!(event.key in map)) return;
    event.preventDefault();
    const next = (map[event.key] + features.length) % features.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  const current = features[activeIndex];
  const panelId = `${baseId}-panel`;
  const slide = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, y: d * 20 }),
    center: { opacity: 1, y: 0 },
    exit: (d: number) =>
      reduce ? { opacity: 0 } : { opacity: 0, y: d * -20, transition: { duration: 0.2, ease: EASE_OUT } },
  };

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      className={cn('@container w-full', className)}
    >
      <div className="grid gap-6 @3xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @3xl:items-start">
        <div className="flex flex-col">
          <div role="tablist" aria-orientation="vertical" aria-label={label} className="flex flex-col gap-1">
            {features.map((feature, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={feature.id}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${feature.id}`}
                  aria-selected={isActive}
                  aria-controls={panelId}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    'relative cursor-pointer overflow-hidden rounded-[14px] py-3.5 ps-6 pe-4 text-start outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#1d3b5c]',
                    isActive ? 'bg-[#ffffff] shadow-[0_14px_34px_-26px_rgba(14,34,56,0.35)]' : 'hover:bg-[#ffffff]/60',
                  )}
                >
                  <span
                    aria-hidden
                    className="absolute start-2.5 top-4 bottom-4 w-0.5 overflow-hidden rounded-full bg-[#0e2238]/10"
                  >
                    {isActive ? (
                      <motion.span
                        style={{ scaleY: autoplay && !reduce ? progress : 1 }}
                        className="absolute inset-0 origin-top rounded-full bg-[#1d3b5c]"
                      />
                    ) : null}
                  </span>
                  <span className="flex items-center gap-3">
                    {feature.icon ? (
                      <span
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-[9px] transition-colors duration-300 [&_svg]:size-4',
                          isActive ? 'bg-[#0e2238] text-[#e3cb9c]' : 'bg-[#e4e0d6] text-[#4a5260]',
                        )}
                      >
                        {feature.icon}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        'font-display text-[16px] font-semibold tracking-[-0.01em] transition-colors',
                        isActive ? 'text-[#0e2238]' : 'text-[#4a5260]',
                      )}
                    >
                      {feature.title}
                    </span>
                  </span>
                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.span
                        key="desc"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT }}
                        className="block overflow-hidden"
                      >
                        <span className={cn('block pt-2 text-[14px] leading-relaxed text-[#4a5260]', feature.icon && 'ps-11')}>
                          {feature.description}
                        </span>
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
          {autoplay && !reduce && features.length > 1 ? (
            <button
              type="button"
              onClick={() => setStopped(!stopped)}
              aria-label={stopped ? playLabel : pauseLabel}
              className="mt-3 inline-flex h-8 cursor-pointer items-center gap-1.5 self-start rounded-full px-3 text-[12px] text-[#4a5260] outline-none hover:bg-[#ffffff] hover:text-[#0e2238] focus-visible:ring-2 focus-visible:ring-[#1d3b5c]"
            >
              {stopped ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
              {stopped ? playLabel : pauseLabel}
            </button>
          ) : null}
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={current ? `${baseId}-tab-${current.id}` : undefined}
          className={cn(
            'relative overflow-hidden rounded-[20px] border border-[#e2e5ea] bg-[#ffffff]',
            visualClassName ?? 'min-h-[420px]',
          )}
        >
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            {current ? (
              <motion.div
                key={current.id}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="h-full"
              >
                {current.visual}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default FeatureSection;
