import { AuroraBackground } from '@/components/ui/aurora-background';

/**
 * Site-wide page background: Aurora Background, fixed behind every page.
 */
export default function AmbientBackdrop() {
  return (
    <div className="bw-ambient" aria-hidden="true">
      <AuroraBackground className="absolute inset-0 h-full w-full">{null}</AuroraBackground>
    </div>
  );
}
