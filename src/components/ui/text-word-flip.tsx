'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

// From 21st.dev "Text Word Flip" (wensity), ported to the `motion` package already installed.
export interface TextWordFlipProps extends Omit<React.ComponentPropsWithoutRef<'span'>, 'children'> {
  words: string[];
  duration?: number;
  letterDelay?: number;
  wordDelay?: number;
  paused?: boolean;
}

export function TextWordFlip({
  words: wordsProp,
  duration = 2200,
  letterDelay = 0.03,
  wordDelay = 0.2,
  paused = false,
  className,
  ...props
}: TextWordFlipProps) {
  const words = React.useMemo(() => wordsProp.map((w) => w.trim()).filter(Boolean), [wordsProp]);
  const [index, setIndex] = React.useState(0);
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [reduceMotion, setReduceMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  React.useEffect(() => {
    if (paused || reduceMotion || isAnimating || words.length <= 1) return;
    const id = window.setTimeout(() => {
      setIndex((p) => (p + 1) % words.length);
      setIsAnimating(true);
    }, Math.max(600, duration));
    return () => window.clearTimeout(id);
  }, [duration, isAnimating, paused, reduceMotion, words.length]);

  const currentWord = words[index % Math.max(words.length, 1)] ?? '';
  const parts = currentWord.split(' ').filter(Boolean);

  if (reduceMotion) {
    return (
      <span className={cn('relative inline-block', className)} {...props}>
        {currentWord}
      </span>
    );
  }

  return (
    <span className={cn('relative inline-block', className)} aria-live="polite" {...props}>
      <AnimatePresence onExitComplete={() => setIsAnimating(false)}>
        <motion.span
          key={`${index}-${currentWord}`}
          className="relative inline-block will-change-transform"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30, x: 30, filter: 'blur(8px)', scale: 1.6, position: 'absolute' }}
          transition={{ type: 'spring', stiffness: 100, damping: 12 }}
        >
          {parts.map((word, wi) => (
            <motion.span
              key={`${word}-${wi}`}
              className="inline-block whitespace-nowrap"
              initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: wi * wordDelay, duration: 0.3 }}
            >
              {/* Joined scripts (Arabic) must not be split into letters, or the glyphs disconnect */}
              {(/[\u0600-\u06FF]/.test(word) ? [word] : Array.from(word)).map((letter, li) => (
                <motion.span
                  key={`${word}-${li}`}
                  className="inline-block will-change-transform"
                  initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: wi * wordDelay + li * letterDelay, duration: 0.2 }}
                >
                  {letter}
                </motion.span>
              ))}
              {wi < parts.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default TextWordFlip;
