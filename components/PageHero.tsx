import { BoltMascot, CHARACTER_FOR } from "./Characters";
import { Curve } from "./Curve";

/** Inner-page hero: royal blue, a character on the right, curved bottom edge. */
export function PageHero({ eyebrow, title, lead, icon, children }: { eyebrow: string; title: string; lead?: string; icon?: string; children?: React.ReactNode }) {
  const Art = (icon && CHARACTER_FOR[icon]) || BoltMascot;
  return (
    <section className="phero has-curve">
      <span className="blob" style={{ width: 520, height: 520, right: -140, top: -180 }} />
      <div className="wrap phero-grid">
        <div>
          <span className="eyebrow" style={{ color: "var(--volt)" }}>{eyebrow}</span>
          <h1 style={{ marginTop: 14, maxWidth: "15em" }}>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        <div className="art" style={{ display: "grid", placeItems: "center" }}>
          <Art size={300} />
        </div>
      </div>
      <Curve />
    </section>
  );
}
