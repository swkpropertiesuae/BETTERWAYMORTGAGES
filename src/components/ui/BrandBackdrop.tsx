/**
 * Site-wide floating glow, adapted from 21st.dev "Floating Gradient" (moumensoliman):
 * large blurred gradient blobs that drift and breathe behind the page.
 *
 * Changes from the original, for a finance brand:
 * - colours come from the logo (emerald "b", gold coin) plus a soft Harbour Navy tint;
 * - loops run 26–38s instead of 8–12s, so motion is felt rather than watched;
 * - pure CSS keyframes (no JS, no hydration), fixed to the viewport, one instance for every page;
 * - static under prefers-reduced-motion, hidden in print. Styles: `.pm-backdrop` in premium.css.
 */
export default function BrandBackdrop() {
  return (
    <div className="pm-backdrop" aria-hidden="true">
      <span className="pm-backdrop__blob pm-backdrop__blob--emerald" />
      <span className="pm-backdrop__blob pm-backdrop__blob--gold" />
      <span className="pm-backdrop__blob pm-backdrop__blob--navy" />
    </div>
  );
}
