// Wavelength bespoke icon set: 48px grid, 2.6 rounded stroke, one volt-yellow accent each.
const ICONS: Record<string, string> = {
 "solar": "<circle cx=\"37\" cy=\"11\" r=\"5\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/><path d=\"M37 2v2M37 18v2M28 11h2M44 11h2\" stroke=\"{A}\"/><path d=\"M5 38 L13 22 L37 22 L29 38 Z\"/><path d=\"M9 30 H33 M17 22 L11 38 M25 22 L19 38\" stroke-width=\"2\"/><path d=\"M21 38 V44 M15 44 H27\"/>",
 "battery": "<rect x=\"11\" y=\"11\" width=\"26\" height=\"32\" rx=\"4\"/><path d=\"M19 6 H29\"/><path d=\"M26 16 L18 29 H24 L21 38 L30 25 H24 L27 16 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/>",
 "ev": "<rect x=\"7\" y=\"7\" width=\"19\" height=\"35\" rx=\"3\"/><rect x=\"11\" y=\"11\" width=\"11\" height=\"7\" rx=\"1.5\" stroke-width=\"2\"/><path d=\"M26 31 C35 31 38 28 38 22 V17\"/><path d=\"M34 11 H42 V17 H34 Z\" stroke-width=\"2.2\"/><path d=\"M19 22 L14 30 H17.5 L16 36 L21.5 28 H18 L19.5 22 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.4\"/>",
 "bulb": "<path d=\"M24 5 a12 12 0 0 0 -7 21.7 V31 h14 v-4.3 A12 12 0 0 0 24 5 Z\"/><path d=\"M18 36 H30 M20 41 H28\"/><path d=\"M19 18 L24 24 L29 18\" stroke=\"{A}\"/>",
 "heatpump": "<rect x=\"5\" y=\"10\" width=\"38\" height=\"27\" rx=\"3\"/><circle cx=\"18\" cy=\"23.5\" r=\"8\"/><path d=\"M18 15.5 C21 19 21 21 18 23.5 C15 26 15 28 18 31.5\" stroke-width=\"2\"/><circle cx=\"18\" cy=\"23.5\" r=\"2.4\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.2\"/><path d=\"M31 17 H38 M31 23.5 H38 M31 30 H38\" stroke-width=\"2\"/><path d=\"M10 37 V41 M38 37 V41\"/>",
 "thermostat": "<circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M13 31 A12 12 0 1 1 35 31\" stroke=\"{A}\" stroke-width=\"3.2\"/><path d=\"M24 24 L31 17\"/><circle cx=\"24\" cy=\"24\" r=\"2.6\" fill=\"{S}\" stroke=\"none\"/>",
 "quote": "<path d=\"M11 5 H29 L37 13 V43 H11 Z\"/><path d=\"M29 5 V13 H37\"/><path d=\"M17 21 H31 M17 27 H27\"/><circle cx=\"33\" cy=\"37\" r=\"7\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/><path d=\"M30 37 l2 2.2 l4 -4.4\" stroke=\"#0B1F3F\" stroke-width=\"2.2\"/>",
 "invoice": "<rect x=\"5\" y=\"11\" width=\"38\" height=\"26\" rx=\"4\"/><path d=\"M5 19 H43\"/><rect x=\"11\" y=\"26\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.4\"/><path d=\"M28 28.5 H37\"/>",
 "star": "<path d=\"M24 5 L29.6 16.8 L42.5 18.3 L33 27.2 L35.5 40 L24 33.6 L12.5 40 L15 27.2 L5.5 18.3 L18.4 16.8 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"2.2\"/>",
 "social": "<path d=\"M7 9 H41 V32 H22 L13 40 V32 H7 Z\"/><path d=\"M24 28 C16.5 22.5 16.5 15.5 20.8 15.5 C22.8 15.5 24 17.6 24 17.6 C24 17.6 25.2 15.5 27.2 15.5 C31.5 15.5 31.5 22.5 24 28 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.5\"/>",
 "leaflet": "<path d=\"M17 26 V6 H33 V26\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"2\"/><path d=\"M21 12 H29 M21 17 H27\" stroke=\"#0B1F3F\" stroke-width=\"1.8\"/><rect x=\"5\" y=\"20\" width=\"38\" height=\"20\" rx=\"3\"/><path d=\"M13 27 H35\"/>",
 "seo": "<circle cx=\"21\" cy=\"21\" r=\"14\"/><path d=\"M31.5 31.5 L42 42\" stroke-width=\"3.2\"/><path d=\"M15 26 V22 M21 26 V15 M27 26 V18\" stroke=\"{A}\" stroke-width=\"3\"/>",
 "ai": "<path d=\"M22 6 L26 18 L38 22 L26 26 L22 38 L18 26 L6 22 L18 18 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"2\"/><path d=\"M38 34 V44 M33 39 H43\"/><path d=\"M37 6 V12 M34 9 H40\" stroke-width=\"2\"/>",
 "hub": "<rect x=\"6\" y=\"6\" width=\"16\" height=\"16\" rx=\"3\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"2\"/><rect x=\"26\" y=\"6\" width=\"16\" height=\"10\" rx=\"3\"/><rect x=\"26\" y=\"20\" width=\"16\" height=\"22\" rx=\"3\"/><rect x=\"6\" y=\"26\" width=\"16\" height=\"16\" rx=\"3\"/>",
 "video": "<rect x=\"5\" y=\"12\" width=\"28\" height=\"24\" rx=\"4\"/><path d=\"M33 20 L43 14 V34 L33 28\"/><path d=\"M15 18.5 L24 24 L15 29.5 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/>",
 "brand": "<path d=\"M24 5 C24 5 11 20 11 29 a13 13 0 0 0 26 0 C37 20 24 5 24 5 Z\"/><path d=\"M17 30 a7 7 0 0 0 7 7\" stroke=\"{A}\" stroke-width=\"3\"/>",
 "calendar": "<rect x=\"6\" y=\"9\" width=\"36\" height=\"33\" rx=\"4\"/><path d=\"M6 18 H42 M16 5 V13 M32 5 V13\"/><rect x=\"26\" y=\"26\" width=\"9\" height=\"9\" rx=\"2\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/>",
 "pin": "<path d=\"M24 44 C24 44 9 30 9 19 a15 15 0 0 1 30 0 C39 30 24 44 24 44 Z\"/><path d=\"M26 10 L19 21 H24 L22 29 L29 18 H24 L26 10 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.4\"/>",
 "mail": "<rect x=\"5\" y=\"12\" width=\"38\" height=\"26\" rx=\"3\"/><path d=\"M5 15 L24 29 L43 15\"/><circle cx=\"40\" cy=\"11\" r=\"6\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/>",
 "shield": "<path d=\"M24 5 L40 11 V24 C40 34 33 40 24 43 C15 40 8 34 8 24 V11 Z\"/><path d=\"M17 24 L22 29 L31 19\" stroke=\"{A}\" stroke-width=\"3.2\"/>",
 "team": "<circle cx=\"17\" cy=\"16\" r=\"6\"/><circle cx=\"33\" cy=\"18\" r=\"5\"/><path d=\"M6 40 C6 31 11 27 17 27 C23 27 28 31 28 40\"/><path d=\"M28 29 C30 27 32 27 33 27 C38 27 42 31 42 38\"/><path d=\"M15 33 L12 39 H16 L15 43 L20 36 H16 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.2\"/>",
 "home": "<path d=\"M6 23 L24 8 L42 23\"/><path d=\"M10 20 V41 H38 V20\"/><path d=\"M20 41 V31 H28 V41\"/><path d=\"M27 15 L34 15 L37 20 L30 20 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.4\"/>",
 "edit": "<path d=\"M9 39 L11 30 L31 10 L38 17 L18 37 Z\"/><path d=\"M27 14 L34 21\" stroke-width=\"2\"/><path d=\"M9 39 L11 30 L18 37 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/><path d=\"M24 42 H40\"/>",
 "blog": "<rect x=\"8\" y=\"5\" width=\"32\" height=\"38\" rx=\"3\"/><rect x=\"13\" y=\"10\" width=\"22\" height=\"9\" rx=\"2\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/><path d=\"M14 26 H34 M14 32 H34 M14 38 H26\"/>",
 "megaphone": "<path d=\"M7 20 V30 H13 L31 38 V12 L13 20 Z\"/><path d=\"M13 30 L16 41 H21 L19 32\"/><path d=\"M36 19 a7 7 0 0 1 0 12\" stroke=\"{A}\" stroke-width=\"3\"/><path d=\"M40 15 a12 12 0 0 1 0 20\" stroke=\"{A}\" stroke-width=\"2.4\"/>",
 "pound": "<circle cx=\"24\" cy=\"24\" r=\"18\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"2.4\"/><path d=\"M29 16 a5 5 0 0 0 -9 3 V32 M16 25 H26 M15 32 H32\" stroke=\"#0B1F3F\" stroke-width=\"2.8\"/>",
 "wave": "<path d=\"M3 30 C10 20 16 20 22 30 S34 40 45 28\"/><path d=\"M28 6 L19 21 H25 L22 33 L33 16 H27 L30 6 Z\" fill=\"{A}\" stroke=\"{O}\" stroke-width=\"1.6\"/>",
 "phone": "<path d=\"M12 6 H20 L23 15 L18 19 C20 24 24 28 29 30 L33 25 L42 28 V36 C42 39 39 42 36 42 C20 41 7 28 6 12 C6 9 9 6 12 6 Z\"/><path d=\"M30 6 a12 12 0 0 1 12 12\" stroke=\"{A}\" stroke-width=\"3\"/>"
};

export type IconName = keyof typeof ICONS | string;
type Variant = "dark" | "navy" | "light" | "volt" | "bare" | "inverse";
const V: Record<Variant, { bg: string | null; S: string; A: string; O: string }> = {
  dark: { bg: "#0032A1", S: "#FFFFFF", A: "#F8EC62", O: "none" },
  navy: { bg: "#0B1F3F", S: "#FFFFFF", A: "#F8EC62", O: "none" },
  light: { bg: "#DDE4EC", S: "#0B1F3F", A: "#F8EC62", O: "#0B1F3F" },
  volt: { bg: "#F8EC62", S: "#0B1F3F", A: "#2B7DE1", O: "#0B1F3F" },
  bare: { bg: null, S: "#0032A1", A: "#F8EC62", O: "#0B1F3F" },
  inverse: { bg: null, S: "#DDE4EC", A: "#F8EC62", O: "none" },
};

export function Icon({ name, size = 40, variant = "dark", className }: { name: IconName; size?: number; variant?: Variant; className?: string }) {
  const v = V[variant];
  const raw = ICONS[name] ?? ICONS.wave;
  const inner = raw.replace(/\{S\}/g, v.S).replace(/\{A\}/g, v.A).replace(/\{O\}/g, v.O);
  const svg = (s: number) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={v.S} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: inner }} />
  );
  if (!v.bg) return <span className={className} style={{ display: "inline-flex" }}>{svg(size)}</span>;
  return (
    <span className={`icon-tile ${className ?? ""}`} style={{ width: size, height: size, borderRadius: Math.round(size * 0.28), background: v.bg }}>
      {svg(Math.round(size * 0.66))}
    </span>
  );
}

export const ICON_NAMES = Object.keys(ICONS);
