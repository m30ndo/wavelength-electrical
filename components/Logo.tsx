/** The Wavelength mark, rebuilt as vectors so the bolt can strike and the ring can shake (see .logo-anim in globals.css). */
export function LogoMark({ size = 48, animated = false, id = "lm" }: { size?: number; animated?: boolean; id?: string }) {
  return (
    <svg
      viewBox="-4 -4 208 208"
      width={size}
      height={size}
      role="img"
      aria-label="Wavelength Electrical"
      className={animated ? "logo-anim" : undefined}
    >
      <defs>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A8BEB" />
          <stop offset=".55" stopColor="#2B7DE1" />
          <stop offset="1" stopColor="#1A5FCC" />
        </linearGradient>
        <linearGradient id={`${id}-deep`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0A3FB8" />
          <stop offset="1" stopColor="#0032A1" />
        </linearGradient>
        <clipPath id={`${id}-in`}>
          <circle cx="100" cy="100" r="58" />
        </clipPath>
        <path id={`${id}-t`} d="M30,100 A70,70 0 0 1 170,100" />
        <path id={`${id}-b`} d="M16,100 A84,84 0 0 0 184,100" />
      </defs>
      <g className="logo-ring">
        <circle cx="100" cy="100" r="97" fill="#fff" stroke="#0B1F3F" strokeWidth="3" />
        <text fontFamily="'Archivo Black', Archivo, sans-serif" fontSize="20" fill="#0B1F3F" letterSpacing="1.5">
          <textPath href={`#${id}-t`} startOffset="50%" textAnchor="middle">WAVELENGTH</textPath>
        </text>
        <text fontFamily="'Archivo Black', Archivo, sans-serif" fontSize="20" fill="#0B1F3F" letterSpacing="1.5">
          <textPath href={`#${id}-b`} startOffset="50%" textAnchor="middle">ELECTRICAL</textPath>
        </text>
        <g clipPath={`url(#${id}-in)`}>
          <rect x="40" y="40" width="120" height="120" fill={`url(#${id}-sea)`} />
          <path className="logo-wave" d="M58,92 C62,56 104,34 136,50 C164,64 170,112 146,146 C132,166 98,170 86,166 C116,158 140,134 138,104 C136,76 112,62 92,66 C78,69 64,78 58,92 Z" fill={`url(#${id}-deep)`} />
          <path d="M60,88 C66,64 88,48 112,48 C96,54 84,64 80,78 C76,74 72,74 70,80 C66,76 62,80 60,88 Z" fill="#DDE4EC" />
        </g>
        <circle cx="100" cy="100" r="58" fill="none" stroke="#0B1F3F" strokeWidth="3.5" />
      </g>
      <path className="logo-bolt" d="M118,52 L82,108 L104,108 L90,160 L134,94 L111,94 L130,52 Z" fill="#F8EC62" stroke="#0B1F3F" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function Bolt({ size = 16, stroke = "#0B1F3F" }: { size?: number; stroke?: string }) {
  return (
    <svg width={size * 0.55} height={size} viewBox="80 50 56 112" aria-hidden="true">
      <path d="M118,52 L82,108 L104,108 L90,160 L134,94 L111,94 L130,52 Z" fill="#F8EC62" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}
