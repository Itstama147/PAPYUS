/**
 * Shared, lightweight header atmosphere inspired by Micro Slats and molten glass.
 * SVG/CSS only: brand-tinted slats, gentle liquid refraction and a soft highlight.
 */
export function HeaderVisuals() {
  return (
    <div aria-hidden="true" className="header-visuals pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <svg
        className="header-visuals__slats absolute inset-y-0 right-0 h-full w-[66%]"
        viewBox="0 0 820 440"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="papyus-slat-fill" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#14583A" stopOpacity=".2" />
            <stop offset=".48" stopColor="#5CC46A" stopOpacity=".28" />
            <stop offset=".78" stopColor="#FFD93D" stopOpacity=".34" />
            <stop offset="1" stopColor="#FFF8CC" stopOpacity=".16" />
          </linearGradient>
          <linearGradient id="papyus-slat-shine" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#FFF8CC" stopOpacity="0" />
            <stop offset=".52" stopColor="#FFF8CC" stopOpacity=".52" />
            <stop offset="1" stopColor="#FFF8CC" stopOpacity="0" />
          </linearGradient>
          <pattern id="papyus-micro-slats" width="18" height="28" patternUnits="userSpaceOnUse">
            <rect x="2" y="2" width="12" height="24" rx="5" fill="url(#papyus-slat-fill)" />
            <rect x="3" y="3" width="2" height="21" rx="1" fill="url(#papyus-slat-shine)" opacity=".45" />
          </pattern>
          <filter id="papyus-slat-refraction" x="-6%" y="-8%" width="112%" height="116%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".009 .027" numOctaves="2" seed="8" result="ripple" />
            <feDisplacementMap in="SourceGraphic" in2="ripple" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <linearGradient id="papyus-slat-fade" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".32" stopColor="white" stopOpacity=".18" />
            <stop offset=".7" stopColor="white" stopOpacity=".92" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id="papyus-slat-mask">
            <rect width="820" height="440" fill="url(#papyus-slat-fade)" />
          </mask>
          <radialGradient id="papyus-liquid-green" cx="50%" cy="50%" r="50%">
            <stop stopColor="#5CC46A" stopOpacity=".42" />
            <stop offset=".68" stopColor="#2F9250" stopOpacity=".22" />
            <stop offset="1" stopColor="#14583A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="papyus-liquid-gold" cx="50%" cy="50%" r="50%">
            <stop stopColor="#FFD93D" stopOpacity=".42" />
            <stop offset=".62" stopColor="#EEB91C" stopOpacity=".17" />
            <stop offset="1" stopColor="#FFF8CC" stopOpacity="0" />
          </radialGradient>
          <filter id="papyus-glass-blur" x="-30%" y="-40%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>
        <g className="header-visuals__liquid" filter="url(#papyus-glass-blur)">
          <ellipse cx="530" cy="105" rx="255" ry="134" fill="url(#papyus-liquid-green)" />
          <ellipse cx="650" cy="315" rx="250" ry="145" fill="url(#papyus-liquid-gold)" />
          <ellipse cx="385" cy="355" rx="215" ry="110" fill="url(#papyus-liquid-green)" />
        </g>
        <rect className="header-visuals__slat-field" width="820" height="440" fill="url(#papyus-micro-slats)" filter="url(#papyus-slat-refraction)" mask="url(#papyus-slat-mask)" />
        <path className="header-visuals__reflection" d="M300 390C430 305 460 167 595 117c75-28 137-13 205-68" stroke="#FFF8CC" strokeOpacity=".45" strokeWidth="2" />
        <path className="header-visuals__reflection header-visuals__reflection--second" d="M435 439c62-102 158-116 211-205 32-53 52-106 130-147" stroke="#5CC46A" strokeOpacity=".45" strokeWidth="8" />
      </svg>
      <div className="header-visuals__sheen absolute inset-y-0 right-0 w-[62%]" />
    </div>
  );
}
