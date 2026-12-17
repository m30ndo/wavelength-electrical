import { LogoMark } from "./Logo";
import { Icon } from "./Icon";
import { SERIES, type Video } from "@/lib/data";

/* Series looks, all from the brand palette. `ink` is the text colour, `rule` the accent line, `icon` the icon variant. */
type Look = { bg: string; ink: string; sub: string; rule: string; ring: string; icon: "inverse" | "bare" };
const LOOK: Record<Video["series"], Look> = {
  explains: { bg: "#0032A1", ink: "#FFFFFF", sub: "#DDE4EC", rule: "#F8EC62", ring: "rgba(255,255,255,.16)", icon: "inverse" },
  install: { bg: "#F8EC62", ink: "#0B1F3F", sub: "#0B1F3F", rule: "#0032A1", ring: "rgba(11,31,63,.14)", icon: "bare" },
  air: { bg: "#0B1F3F", ink: "#FFFFFF", sub: "#DDE4EC", rule: "#F8EC62", ring: "rgba(255,255,255,.14)", icon: "inverse" },
  team: { bg: "#DDE4EC", ink: "#0B1F3F", sub: "#0B1F3F", rule: "#0032A1", ring: "rgba(0,50,161,.16)", icon: "bare" },
};

const TOPIC: Record<string, { icon: string; label: string }> = {
  "solar-panels": { icon: "solar", label: "Solar" },
  "battery-storage": { icon: "battery", label: "Batteries" },
  "ev-charging": { icon: "ev", label: "EV charging" },
  "heat-pumps": { icon: "heatpump", label: "Heat pumps" },
  electrical: { icon: "bulb", label: "Electrical" },
};

/** A still, fully graphic branded cover (Instagram stills carry burned-in captions, so they are not used here) for a video: series colour, the logo's ring and wave, the topic's bespoke icon, title and a play button. */
export function VideoCover({ v, idx = 0 }: { v: Video; idx?: number }) {
  const L = LOOK[v.series] ?? LOOK.explains;
  const s = SERIES[v.series] ?? SERIES.explains;
  const t = (v.service_slug && TOPIC[v.service_slug]) || { icon: "wave", label: "Wavelength" };
  return (
    <span className="vc2" style={{ background: L.bg, color: L.ink }}>
      <svg className="vc2-art" viewBox="0 0 90 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="45" cy="54" r="30" fill="none" stroke={L.ring} strokeWidth="0.8" />
        <circle cx="45" cy="54" r="40" fill="none" stroke={L.ring} strokeWidth="0.6" />
        <circle cx="45" cy="54" r="52" fill="none" stroke={L.ring} strokeWidth="0.4" />
        <path d="M-2 90 C14 82 24 82 38 90 S64 98 92 88" fill="none" stroke={L.rule} strokeWidth="1.1" strokeLinecap="round" />
      </svg>

      <span className="vc2-top">
        <span className="vc2-logo"><LogoMark size={38} id={`vc${idx}`} /></span>
        <span className="vc2-topic" style={{ borderColor: L.ring, color: L.sub }}>{t.label}</span>
      </span>

      <span className="vc2-icon"><Icon name={t.icon} size={96} variant={L.icon} /></span>

      <span className="vc2-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 5 L19 12 L8 19 Z" /></svg>
      </span>

      <span className="vc2-txt">
        <span className="vc2-ser"><i style={{ background: L.rule }} />{s.name}</span>
        <b>{v.title}</b>
        <span className="vc2-watch" style={{ color: L.sub }}>Watch now</span>
      </span>
    </span>
  );
}
