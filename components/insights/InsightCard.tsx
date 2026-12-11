import Link from "next/link";
import type { Post } from "@/lib/data";
import { cat, readMins } from "@/lib/insights";
import { Icon } from "../Icon";

/** A card for one Insights article, with its category colour and reading time. */
export function InsightCard({ p, big = false }: { p: Post; big?: boolean }) {
  const c = cat(p.category);
  return (
    <Link href={`/insights/${p.slug}`} className={`icard ${big ? "big" : ""}`}>
      <div className="icard-img" style={{ background: c.bg }}>
        {p.cover_url ? <img src={p.cover_url} alt="" loading="lazy" /> : <Icon name={c.icon} size={90} variant="bare" />}
        <span className="icard-tag" style={{ background: c.bg, color: c.fg }}>
          <Icon name={c.icon} size={18} variant={c.fg === "#fff" ? "inverse" : "bare"} /> {p.category}
        </span>
      </div>
      <div className="icard-body">
        <h3>{p.title}</h3>
        {p.excerpt && <p>{p.excerpt}</p>}
        <span className="icard-meta">{readMins(p)} min read <i>→</i></span>
      </div>
    </Link>
  );
}
