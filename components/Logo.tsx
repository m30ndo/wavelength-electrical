/** The Wavelength badge, from the client's own artwork (public/logo.png), with the outlines and lettering in black. */
export function LogoMark({ size = 48, id }: { size?: number; animated?: boolean; id?: string }) {
  return <img src="/logo.png" width={size} height={size} alt="Wavelength Electrical" className="logo-img" data-id={id} style={{ width: size, height: size, display: "block" }} />;
}

export function Bolt({ size = 16, stroke = "#0B1F3F" }: { size?: number; stroke?: string }) {
  return (
    <svg width={size * 0.55} height={size} viewBox="80 50 56 112" aria-hidden="true">
      <path d="M118,52 L82,108 L104,108 L90,160 L134,94 L111,94 L130,52 Z" fill="#F8EC62" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}
