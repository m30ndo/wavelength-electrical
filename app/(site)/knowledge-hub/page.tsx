import Link from "next/link";
import { getPosts } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Blocks";

export const metadata = { title: "Knowledge Hub: solar, battery and electrical guides", description: "Plain-English answers to the questions Sussex homeowners ask about solar panels, batteries, EV chargers and electrics." };

export default async function Hub({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const [{ c }, posts] = await Promise.all([searchParams, getPosts()]);
  const cats = Array.from(new Set(posts.map((p) => p.category)));
  const shown = c ? posts.filter((p) => p.category === c) : posts;
  return (
    <>
      <PageHero eyebrow="Knowledge Hub" title="Solar and electrical questions, honestly answered" lead="Written and checked by our engineers. Every guide starts with the short answer." icon="bulb" />
      <section className="band">
        <div className="wrap">
          <nav className="tabs" aria-label="Topics">
            <Link href="/knowledge-hub" className={!c ? "on" : ""}>All</Link>
            {cats.map((x) => <Link key={x} href={`/knowledge-hub?c=${encodeURIComponent(x)}`} className={c === x ? "on" : ""}>{x}</Link>)}
          </nav>
          <div className="grid g3">
            {shown.map((p) => (
              <Link key={p.slug} href={`/knowledge-hub/${p.slug}`} className="card" style={{ padding: 0, overflow: "hidden", textDecoration: "none", color: "inherit" }}>
                {p.cover_url && <img src={p.cover_url} alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} loading="lazy" />}
                <div style={{ padding: 20, display: "grid", gap: 8 }}>
                  <span className="eyebrow">{p.category}</span>
                  <h3 style={{ fontSize: 19 }}>{p.title}</h3>
                  <p className="muted" style={{ fontSize: 15 }}>{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
