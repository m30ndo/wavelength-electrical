import Link from "next/link";
import { LogoMark } from "./Logo";
import { BoltMascot } from "./Characters";
import { Icon } from "./Icon";
import { SERIES, type Project, type Review, type Video } from "@/lib/data";
import { ReelPlayer } from "./ReelPlayer";

export function ReelCard({ v, idx = 0 }: { v: Video; idx?: number }) {
  const s = SERIES[v.series] ?? SERIES.explains;
  return (
    <ReelPlayer url={v.url ?? null} title={v.title}>
      {v.cover_url ? <img src={v.cover_url} alt="" loading="lazy" /> : null}
      <span className="bug">
        <LogoMark size={40} id={`reel${idx}`} />
      </span>
      <span className="play" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#0B1F3F" /></svg>
      </span>
      <span className="band-b" style={{ background: s.bg, borderTop: `3px solid ${v.series === "install" ? "var(--navy)" : s.tag}` }}>
        <span style={{ color: s.tag }}>{s.name}</span>
        <b style={{ color: s.fg }}>{v.title}</b>
      </span>
    </ReelPlayer>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const photo = p.photos?.[0];
  return (
    <article className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ aspectRatio: "4/3", background: "var(--mist)", position: "relative" }}>
        {photo && <img src={photo} alt={`${p.system ?? "Install"} in ${p.town ?? "Sussex"}`} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
        {p.town && <span className="pill" style={{ position: "absolute", left: 14, bottom: 14 }}>{p.town}</span>}
      </div>
      <div style={{ padding: 20, display: "grid", gap: 6 }}>
        <span className="eyebrow">{p.system}</span>
        <h3 style={{ fontSize: 18 }}>{p.title}</h3>
        <p className="muted" style={{ fontSize: 15 }}>{p.summary}</p>
      </div>
    </article>
  );
}

export function Reviews({ reviews, rating }: { reviews: Review[]; rating: { label: string; count: number } }) {
  return (
    <section className="band">
      <div className="wrap">
        <div className="panel-bold" style={{ display: "block" }}>
        <div className="section-head">
          <div style={{ display: "grid", gap: 12 }}>
            <span className="eyebrow">Reviews</span>
            <h2>Rated {rating.label.toLowerCase()} by Sussex homeowners</h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ font: "900 52px/1 var(--head)", color: "var(--volt)" }}>{rating.label}</span>
            <span>
              <span style={{ color: "#F5B400", letterSpacing: 2 }}>★★★★★</span>
              <br />
              {rating.count} Google reviews
            </span>
          </div>
        </div>
        {reviews.length > 0 ? (
          <div className="grid g3">
            {reviews.slice(0, 6).map((r, i) => (
              <article key={r.id ?? i} style={{ background: "#102A52", border: "1px solid #1F3E70", borderRadius: 20, padding: 22, display: "grid", gap: 10 }}>
                <span style={{ color: "#F5B400", letterSpacing: 2 }}>{"★".repeat(r.rating)}</span>
                <p style={{ color: "#dde4ec" }}>{r.body}</p>
                <b style={{ color: "#fff", fontFamily: "var(--head)" }}>
                  {r.author}
                  {r.town ? ` · ${r.town}` : ""}
                </b>
              </article>
            ))}
          </div>
        ) : (
          <p>Read our reviews on Google, or ask us for references from homes near you.</p>
        )}
        </div>
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  if (!items.length) return null;
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={i}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}

export function CtaBand({ title = "Find out what solar could do for your home", text = "Free survey, itemised quote, no pressure." }: { title?: string; text?: string }) {
  return (
    <section className="band">
      <div className="wrap">
        <div className="cta-band">
          <div style={{ display: "grid", gap: 10, position: "relative" }}>
            <h2 style={{ color: "var(--navy)" }}>{title}</h2>
            <p style={{ fontSize: 17 }}>{text}</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", position: "relative" }}>
            <Link href="/find" className="btn btn-royal">Start my free quote</Link>
          </div>
          <span style={{ position: "absolute", right: "34%", bottom: -30 }} className="cta-mascot"><BoltMascot size={150} /></span>
        </div>
      </div>
    </section>
  );
}

export function TechTile({ href, icon, name, text, tag, feature }: { href: string; icon: string; name: string; text?: string; tag?: string; feature?: boolean }) {
  return (
    <Link href={href} className={`tech ${feature ? "feature" : ""}`}>
      {tag && <span className="pill">{tag}</span>}
      <Icon name={icon} size={64} variant={feature ? "volt" : "dark"} />
      <h3>{name}</h3>
      {text && <p style={{ fontSize: 15 }}>{text}</p>}
      <span className="go">Explore →</span>
    </Link>
  );
}

export const slugify = (s: string) => s.toLowerCase().replace(/\*\*/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Minimal markdown: ## headings, **bold**, - lists, 1. lists, *italic* lines, links, paragraphs. */
export function Markdown({ text, className = "" }: { text?: string | null; className?: string }) {
  if (!text) return null;
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[(.+?)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
  const html = text
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split("\n");
      if (lines.every((l) => /^\s*-\s+/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*-\s+/, ""))}</li>`).join("")}</ul>`;
      if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+\.\s+/, ""))}</li>`).join("")}</ol>`;
      if (lines.length === 1 && /^\*[^*].*\*$/.test(lines[0].trim())) return `<p class="note">${inline(lines[0].trim().slice(1, -1))}</p>`;
      return lines
        .map((l) => (l.startsWith("## ") ? `<h2 id="${slugify(l.slice(3))}">${inline(l.slice(3))}</h2>` : l.startsWith("### ") ? `<h3>${inline(l.slice(4))}</h3>` : l.trim() ? `<p>${inline(l)}</p>` : ""))
        .join("");
    })
    .join("");
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
