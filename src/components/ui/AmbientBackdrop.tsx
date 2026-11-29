import { GradientBackground } from '@/components/ui/light-mint-cream-gradient-hero-background';

/**
 * Site-wide page background: 21st.dev "Light Mint Cream" gradient, fixed behind every page.
 * A light white wash keeps body text at full contrast on the teal corners.
 */
export default function AmbientBackdrop() {
  return (
    <div className="bw-ambient" aria-hidden="true">
      <GradientBackground className="absolute inset-0" />
      <div className="bw-ambient-wash" />
    </div>
  );
}
