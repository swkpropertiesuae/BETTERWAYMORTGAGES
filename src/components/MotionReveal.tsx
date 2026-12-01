import type { ReactNode } from 'react';
import { SwissReveal } from '@/components/ui/MotionPrimitives';

/** Shared section wrapper: the same quiet rise-in as the home page, on every inner page. */
export default function MotionReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <SwissReveal className={className}>{children}</SwissReveal>;
}
