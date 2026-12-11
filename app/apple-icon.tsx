import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0032A1" }}>
        <svg width="150" height="150" viewBox="40 40 120 120"><circle cx="100" cy="100" r="58" fill="#2B7DE1" stroke="#fff" strokeWidth="5" /><path d="M118,52 L82,108 L104,108 L90,160 L134,94 L111,94 L130,52 Z" fill="#F8EC62" stroke="#0B1F3F" strokeWidth="4" transform="translate(100 100) scale(.82) translate(-108 -106)" /></svg>
      </div>
    ),
    size,
  );
}
