import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

async function fonts() {
  const dir = join(process.cwd(), "node_modules/@fontsource");
  const [h, t] = await Promise.all([
    readFile(join(dir, "archivo/files/archivo-latin-900-normal.woff")),
    readFile(join(dir, "inter/files/inter-latin-600-normal.woff")),
  ]);
  return [
    { name: "Archivo", data: h, weight: 900 as const, style: "normal" as const },
    { name: "Inter", data: t, weight: 600 as const, style: "normal" as const },
  ];
}

const BOLT = "M118,52 L82,108 L104,108 L90,160 L134,94 L111,94 L130,52 Z";

/** The branded social sharing image: royal blue, big headline, the bolt, a marching yellow line. */
export async function ogImage({ kicker, title, foot = "Solar · Batteries · EV chargers · Heat pumps · Electrical" }: { kicker: string; title: string; foot?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(135deg, #0a47c9 0%, #0032A1 45%, #0B1F3F 100%)", padding: "64px 72px", color: "#fff", fontFamily: "Inter", position: "relative" }}>
        <svg width="420" height="420" viewBox="70 40 80 130" style={{ position: "absolute", right: -30, bottom: -60, opacity: 0.95 }}>
          <path d={BOLT} fill="#F8EC62" stroke="#0B1F3F" strokeWidth="4" strokeLinejoin="round" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="74" height="74" viewBox="40 40 120 120"><circle cx="100" cy="100" r="58" fill="#2B7DE1" stroke="#fff" strokeWidth="6" /><path d={BOLT} fill="#F8EC62" stroke="#0B1F3F" strokeWidth="4" transform="translate(100 100) scale(.82) translate(-108 -106)" /></svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Archivo", fontSize: 34, lineHeight: 1 }}>Wavelength</span>
            <span style={{ fontSize: 20, color: "#c9d6ea", marginTop: 4 }}>Electrical · Lancing, Sussex</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <span style={{ fontSize: 24, color: "#F8EC62", textTransform: "uppercase", letterSpacing: 3, marginBottom: 14 }}>{kicker}</span>
          <span style={{ fontFamily: "Archivo", fontSize: title.length > 60 ? 54 : 66, lineHeight: 1.04, letterSpacing: -1.5 }}>{title}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", width: 760, height: 6, backgroundImage: "repeating-linear-gradient(90deg, #F8EC62 0 12px, transparent 12px 28px)" }} />
          <span style={{ fontSize: 22, color: "#dde4ec" }}>{foot}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
