'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';

/**
 * A quiet headline rotator: each phrase rises into a clipped line and the previous one leaves
 * upwards. No blur, no scaling. Decorative only (aria-hidden); the heading carries the full
 * sentence in its aria-label. With reduced motion it shows the first phrase and stops.
 */
export function HeadlineRotator({ words, interval = 2800, className }: { words: string[]; interval?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className={`pm-rotator ${className ?? ''}`} aria-hidden="true">
      {/* Invisible longest phrase reserves the width/height so the layout never jumps. */}
      <span className="pm-rotator__sizer">{words.reduce((a, b) => (b.length > a.length ? b : a), '')}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={i}
          className="pm-rotator__word"
          initial={reduce ? false : { y: '105%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-105%' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
