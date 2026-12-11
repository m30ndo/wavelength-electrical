import { Icon } from "../Icon";

/** A row of steps joined by a marching yellow energy line. */
export function ServiceFlow({ title, nodes }: { title: string; nodes: { icon: string; label: string; note: string }[] }) {
  return (
    <section className="band flow-band" id="how">
      <div className="wrap">
        <div style={{ maxWidth: 720, marginBottom: 40 }} className="rv">
          <span className="eyebrow">How it works</span>
          <h2 style={{ marginTop: 12 }}>{title}</h2>
        </div>
        <ol className="sflow" style={{ ["--n" as string]: nodes.length }}>
          {nodes.map((n, i) => (
            <li key={n.label} className="rv">
              <span className="sflow-ic"><Icon name={n.icon} size={74} variant={i === 0 ? "volt" : "dark"} /></span>
              <b>{n.label}</b>
              <span>{n.note}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
