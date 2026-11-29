/**
 * Site-wide ambient backdrop: three static, very soft gold / emerald / steel light washes.
 * Deliberately motionless — the corporate look relies on restraint, not drifting effects.
 */
export default function AmbientBackdrop() {
  return (
    <div className="bw-ambient" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
