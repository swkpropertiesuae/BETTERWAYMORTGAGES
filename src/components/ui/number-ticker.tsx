'use client';
// Adapted from the 21st.dev "Number Ticker" (danielpetho): tweens from 0 to the target the
// first time it scrolls into view. Server HTML renders the final value, so no "0" flash for
// crawlers or no-JS readers.

import { animate, motion, useInView, useMotionValue, useTransform } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export function NumberTicker({
  target,
  from = 0,
  duration = 1.6,
  className,
}: {
  target: number;
  from?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const count = useMotionValue(target);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView || reduce) return;
    count.set(from);
    const controls = animate(count, target, { duration, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reduce, count, from, target, duration]);

  return (
    <motion.span ref={ref} className={cn('num tabular-nums', className)}>
      {rounded}
    </motion.span>
  );
}

export default NumberTicker;
