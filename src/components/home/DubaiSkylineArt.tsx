/**
 * Fine-line Dubai skyline, drawn as vector (no raster, no AI imagery) so it stays razor sharp
 * at any size. Landmarks left → right: Dubai Frame, Emirates Towers, Burj Khalifa, Cayan Tower,
 * Marina towers, Burj Al Arab. Strokes use currentColor and non-scaling widths.
 */
export default function DubaiSkylineArt({ className }: { className?: string }) {
  const line = { vectorEffect: 'non-scaling-stroke' as const };
  return (
    <svg viewBox="0 0 800 300" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" strokeLinecap="round" className={className} aria-hidden="true">
      {/* Dubai Frame */}
      <path {...line} d="M40 290V170h44v120M48 290V178h28v112M40 170h44" />
      {/* Low-rise block */}
      <path {...line} d="M96 290V228h36v62M104 236v46M112 236v46M120 236v46" />
      {/* Emirates Towers (twin wedges) */}
      <path {...line} d="M148 290V150l14-34 14 34v140M154 290V152M170 290V152" />
      <path {...line} d="M186 290V176l11-26 11 26v114" />
      {/* Mid-rise */}
      <path {...line} d="M222 290V206h30v84M222 222h30M222 238h30M222 254h30M222 270h30" />
      {/* Burj Khalifa: stepped setbacks to the spire */}
      <path
        {...line}
        d="M300 290V196h8v-40h8v-44h7v-40h5v-34h4V6l2 0v32h4v34h5v40h7v44h8v40h8v94"
      />
      <path {...line} d="M330 290V120M322 290V160" strokeOpacity={0.55} />
      {/* Tower cluster */}
      <path {...line} d="M372 290V182h26v108M378 196h14M378 212h14M378 228h14M378 244h14" />
      <path {...line} d="M408 290V140h22v150M408 160h22" />
      {/* Cayan Tower (twisted) */}
      <path {...line} d="M446 290c-4-30 8-60 0-92s8-60 0-86h22c8 26-4 54 0 86s-4 62 0 92" />
      <path {...line} d="M452 116c6 30-6 60 2 92s-4 54 2 82" strokeOpacity={0.55} />
      {/* Marina towers */}
      <path {...line} d="M494 290V128h20v162M500 140h8" />
      <path {...line} d="M524 290V164h24v126M524 180h24M524 196h24" />
      <path {...line} d="M560 290V196h18v94" />
      {/* Burj Al Arab (sail) */}
      <path {...line} d="M640 290V92c40 26 62 92 58 198" />
      <path {...line} d="M640 120c26 20 40 66 40 170M640 160c16 16 24 58 24 130" strokeOpacity={0.55} />
      <path {...line} d="M632 92h8M636 92V70" />
      {/* Waterline */}
      <path {...line} d="M10 290h780" />
      <path {...line} d="M110 298h120M300 298h200M580 298h160" strokeOpacity={0.4} />
    </svg>
  );
}
