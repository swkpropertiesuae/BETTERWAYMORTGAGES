import { Component as GradientBackdrop } from '@/components/ui/gradient-backgrounds';

/**
 * Site-wide page and section background: radial white-to-indigo gradient, fixed behind every page.
 */
export default function AmbientBackdrop() {
  return (
    <div className="bw-ambient" aria-hidden="true">
      <GradientBackdrop className="h-full min-h-0 w-full" />
    </div>
  );
}
