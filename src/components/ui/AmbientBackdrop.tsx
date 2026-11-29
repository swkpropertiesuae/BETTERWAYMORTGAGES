import { GradientBackground } from '@/components/ui/cotton-bubblegum-lilac';

/**
 * Site-wide page background: 21st.dev "Cotton Bubblegum Lilac" gradient, fixed behind every page.
 * A light white wash keeps body text at full contrast on the pastel bands.
 */
export default function AmbientBackdrop() {
  return (
    <div className="bw-ambient" aria-hidden="true">
      <GradientBackground className="absolute inset-0" />
      <div className="bw-ambient-wash" />
    </div>
  );
}
