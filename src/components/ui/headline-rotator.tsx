'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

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
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={i}
          className="pm-rotator__word"
          initial={reduce ? false : { y: '72%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-72%', opacity: 0 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
