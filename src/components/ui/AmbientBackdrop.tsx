/**
 * Site-wide floating ambient backdrop: drifting gold / emerald / steel light orbs plus
 * 21st.dev "Floating paths" (bundui) lines. Pure CSS animation, server-rendered, motion-safe.
 */
const PATHS = [1, -1].flatMap((position) =>
  Array.from({ length: 14 }, (_, i) => ({
    key: `${position}-${i}`,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.8 + i * 0.08,
    opacity: 0.07 + i * 0.016,
    gold: i % 4 === 0,
    // deterministic durations: no Math.random, so server and client markup match
    dur: 24 + ((i * 7 + (position > 0 ? 3 : 0)) % 14),
  })),
);

export default function AmbientBackdrop() {
  return (
    <div className="bw-ambient" aria-hidden="true">
      <i />
      <i />
      <i />
      <svg className="bw-ambient-paths" viewBox="-420 -220 1140 1120" preserveAspectRatio="xMidYMid slice" fill="none">
        {PATHS.map((p) => (
          <path
            key={p.key}
            d={p.d}
            stroke={p.gold ? '#b08a2e' : '#0b2340'}
            strokeWidth={p.width}
            strokeOpacity={p.opacity}
            style={{ animationDuration: `${p.dur}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
