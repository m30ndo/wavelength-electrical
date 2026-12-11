import { LogoMark } from "./Logo";
import { BatteryBuddy, BoltMascot, BulbBuddy, ChargerBuddy, HeatPumpBuddy, SunPanel } from "./Characters";
import { SERIES, type Video } from "@/lib/data";

const ART: Record<string, (p: { size?: number }) => React.JSX.Element> = {
  "solar-panels": SunPanel, "battery-storage": BatteryBuddy, "ev-charging": ChargerBuddy, "heat-pumps": HeatPumpBuddy, electrical: BulbBuddy,
};

/* Series colours: background, back wave (+opacity), front wave (+opacity), label, title */
type Look = { bg: string; w1: string; o1: number; w2: string; o2: number; tag: string; fg: string };
const LOOK: Record<Video["series"], Look> = {
  explains: { bg: "#0032A1", w1: "#2B7DE1", o1: 0.35, w2: "#2B7DE1", o2: 0.55, tag: "#F8EC62", fg: "#fff" },
  install: { bg: "#F8EC62", w1: "#ffffff", o1: 0.55, w2: "#0B1F3F", o2: 1, tag: "#F8EC62", fg: "#fff" },
  air: { bg: "#0B1F3F", w1: "#2B7DE1", o1: 0.35, w2: "#2B7DE1", o2: 0.55, tag: "#F8EC62", fg: "#fff" },
  team: { bg: "#DDE4EC", w1: "#ffffff", o1: 0.7, w2: "#0032A1", o2: 1, tag: "#F8EC62", fg: "#fff" },
};

/** A designed cover for a video: series colour, the topic's character, waves, logo, title and play button. */
export function VideoCover({ v, idx = 0 }: { v: Video; idx?: number }) {
  const L = LOOK[v.series] ?? LOOK.explains;
  const Art = (v.service_slug && ART[v.service_slug]) || BoltMascot;
  const s = SERIES[v.series] ?? SERIES.explains;
  return (
    <span className="vcover" style={{ background: L.bg, color: L.fg }}>
      <svg className="vcover-waves" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 62 C15 52 25 72 50 62 S85 52 100 62 V100 H0Z" fill={L.w1} opacity={L.o1} />
        <path d="M0 72 C20 62 30 82 55 72 S90 64 100 72 V100 H0Z" fill={L.w2} opacity={L.o2} />
        <path d="M0 58 C15 48 25 68 50 58 S85 48 100 58" fill="none" stroke="#F8EC62" strokeWidth="1.2" strokeDasharray="1 3" vectorEffect="non-scaling-stroke" className="vcover-ant" />
      </svg>
      <span className="vcover-logo"><LogoMark size={44} id={`vc${idx}${v.id ?? ""}`} /></span>
      <span className="vcover-art bob"><Art size={200} /></span>
      <span className="vcover-play" aria-hidden="true">▶</span>
      <span className="vcover-txt">
        <span className="vcover-ser" style={{ color: L.tag }}>{s.name}</span>
        <b>{v.title}</b>
      </span>
    </span>
  );
}
