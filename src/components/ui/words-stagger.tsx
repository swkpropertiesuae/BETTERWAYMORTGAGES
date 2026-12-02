'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';

// Adapted from 21st.dev "Words Stagger" (tom_ui): each word settles in from a soft blur, once, on load.
// Renders spans only, so it sits inside the caller's heading; the heading keeps the full text as its name.
export function WordsStagger({ text, delay = 0, stagger = 0.06 }: { text: string; delay?: number; stagger?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{text}</>;
  const words = text.split(' ').filter(Boolean);
  return (
    <motion.span
      aria-hidden="true"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => [
        i > 0 ? ' ' : null,
        <motion.span
          key={`${w}-${i}`}
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: '0.35em', filter: 'blur(10px)' },
            visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          {w}
        </motion.span>,
      ])}
    </motion.span>
  );
}
