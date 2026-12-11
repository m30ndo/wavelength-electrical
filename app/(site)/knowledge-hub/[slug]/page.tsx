import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, getPosts } from "@/lib/data";
import { CtaBand, Markdown } from "@/components/Blocks";
import { ReelPlayer } from "@/components/ReelPlayer";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  return p ? { title: p.title, description: p.seo_description ?? p.excerpt } : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!p) notFound();
  const more = all.filter((x) => x.slug !== slug).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: p.title, author: { "@type": "Organization", name: p.author ?? "Wavelength Electrical" }, datePublished: p.published_at, image: p.cover_url };
  return (
    <>
      <article className="band">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <Link href="/knowledge-hub" style={{ fontWeight: 700, textDecoration: "none" }}>← Knowledge Hub</Link>
          <p className="eyebrow" style={{ margin: "20px 0 10px" }}>{p.category}</p>
          <h1 style={{ fontSize: "clamp(32px,4.4vw,52px)" }}>{p.title}</h1>
          <p className="muted" style={{ margin: "14px 0 26px" }}>By {p.author ?? "the Wavelength team"}{p.published_at ? ` · ${new Date(p.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}` : ""}</p>
          {p.video_url ? (
            <div style={{ maxWidth: 360, marginBottom: 28 }}>
              <ReelPlayer url={p.video_url} title={p.title}>{p.cover_url && <img src={p.cover_url} alt="" />}<span className="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#0B1F3F" /></svg></span></ReelPlayer>
            </div>
          ) : (
            p.cover_url && <img src={p.cover_url} alt="" style={{ borderRadius: 24, width: "100%", aspectRatio: "16/9", objectFit: "cover", marginBottom: 28 }} />
          )}
          <Markdown text={p.body} />
        </div>
      </article>
      {more.length > 0 && (
        <section className="band soft">
          <div className="wrap">
            <h2 style={{ marginBottom: 24 }}>More guides</h2>
            <div className="grid g3">
              {more.map((m) => (
                <Link key={m.slug} href={`/knowledge-hub/${m.slug}`} className="card" style={{ textDecoration: "none", color: "inherit", display: "grid", gap: 8 }}>
                  <span className="eyebrow">{m.category}</span>
                  <h3 style={{ fontSize: 18 }}>{m.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
