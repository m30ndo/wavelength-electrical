import { BatteryBuddy, BoltMascot, BulbBuddy, ChargerBuddy, HeatPumpBuddy, SunPanel } from "../Characters";
import { Icon } from "../Icon";
import type { Post } from "@/lib/data";

type Art = (p: { size?: number }) => React.JSX.Element;
type Look = { bg: string; wave: string; line: string; main: Art; friends: Art[]; badge?: string };

/* Each topic gets its own colours and character; a second character varies post to post. */
const LOOK: Record<string, Look> = {
  "Going electric": { bg: "linear-gradient(140deg,#0a47c9,#0032A1 60%,#0B1F3F)", wave: "#2B7DE1", line: "#F8EC62", main: BoltMascot, friends: [SunPanel, BatteryBuddy, ChargerBuddy, HeatPumpBuddy] },
  "Heat pumps": { bg: "linear-gradient(140deg,#2B7DE1,#0032A1)", wave: "#BFD9FA", line: "#F8EC62", main: HeatPumpBuddy, friends: [SunPanel, BoltMascot, BulbBuddy] },
  Solar: { bg: "linear-gradient(140deg,#0032A1,#0B1F3F)", wave: "#2B7DE1", line: "#F8EC62", main: SunPanel, friends: [BatteryBuddy, BoltMascot, ChargerBuddy] },
  Batteries: { bg: "linear-gradient(140deg,#13305e,#0B1F3F)", wave: "#0032A1", line: "#F8EC62", main: BatteryBuddy, friends: [SunPanel, BulbBuddy, BoltMascot] },
  "EV charging": { bg: "linear-gradient(140deg,#e9eff7,#BFD9FA)", wave: "#2B7DE1", line: "#0032A1", main: ChargerBuddy, friends: [SunPanel, BatteryBuddy, BoltMascot] },
  "Grants & money": { bg: "linear-gradient(140deg,#fff59a,#F8EC62)", wave: "#0032A1", line: "#0B1F3F", main: BoltMascot, friends: [SunPanel, HeatPumpBuddy, BatteryBuddy], badge: "pound" },
};

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** A designed cover for an Insights article, in the site's colours, instead of a video still. */
export function InsightCover({ p, hero = false }: { p: Post; hero?: boolean }) {
  const L = LOOK[p.category] ?? LOOK["Going electric"];
  const h = hash(p.slug);
  const Friend = L.friends[h % L.friends.length];
  const flip = h % 2 === 1;
  const Main = L.main;
  return (
    <span className={`icover ${hero ? "hero" : ""} ${flip ? "flip" : ""}`} style={{ background: L.bg }} aria-hidden="true">
      <svg className="icover-waves" viewBox="0 0 100 60" preserveAspectRatio="none">
        <circle cx={flip ? 18 : 82} cy="16" r="22" fill="#fff" opacity=".08" />
        <path d="M0 40 C18 32 30 48 52 40 S86 32 100 40 V60 H0Z" fill={L.wave} opacity=".35" />
        <path d="M0 47 C20 40 34 54 56 47 S88 40 100 47 V60 H0Z" fill={L.wave} opacity=".6" />
        <path d="M0 38 C18 30 30 46 52 38 S86 30 100 38" fill="none" stroke={L.line} strokeWidth="1.3" strokeDasharray="1 3.2" vectorEffect="non-scaling-stroke" className="icover-ant" />
      </svg>
      <span className="icover-main bob"><Main size={hero ? 320 : 220} /></span>
      <span className="icover-friend bob" style={{ animationDelay: ".6s" }}><Friend size={hero ? 170 : 120} /></span>
      {L.badge && <span className="icover-badge"><Icon name={L.badge} size={hero ? 84 : 58} variant="navy" /></span>}
    </span>
  );
}
