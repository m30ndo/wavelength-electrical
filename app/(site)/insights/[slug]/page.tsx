import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, getPosts } from "@/lib/data";
import { CtaBand, Markdown } from "@/components/Blocks";
import { ReelPlayer } from "@/components/ReelPlayer";
import { PostcodeStart } from "@/components/PostcodeStart";
import { InsightCard } from "@/components/insights/InsightCard";
import { ReadingProgress } from "@/components/insights/ReadingProgress";
import { Icon } from "@/components/Icon";
import { cat, fmtDate, readMins, toc } from "@/lib/insights";
import { Curve } from "@/components/Curve";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  return p ? { title: p.title, description: p.seo_description ?? p.excerpt, openGraph: { images: p.cover_url ? [p.cover_url] : [] } } : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!p) notFound();
  const c = cat(p.category);
  const contents = toc(p.body);
  const same = all.filter((x) => x.slug !== slug && x.category === p.category);
  const more = [...same, ...all.filter((x) => x.slug !== slug && x.category !== p.category)].slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, author: { "@type": "Organization", name: "Wavelength Electrical" }, datePublished: p.published_at, image: p.cover_url };
  return (
    <>
      <ReadingProgress />
      <section className="ahero has-curve" style={{ ["--cb" as string]: c.bg, ["--cf" as string]: c.fg }}>
        <div className="wrap ahero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/insights">Insights</Link> / <Link href={`/insights?c=${encodeURIComponent(p.category)}`}>{p.category}</Link></nav>
            <span className="atag"><Icon name={c.icon} size={20} variant={c.fg === "#fff" ? "inverse" : "bare"} /> {p.category}</span>
            <h1>{p.title}</h1>
            {p.excerpt && <p className="lead">{p.excerpt}</p>}
            <p className="ameta">{[p.author ?? "The Wavelength team", fmtDate(p.published_at), `${readMins(p)} min read`].filter(Boolean).join(" · ")}</p>
          </div>
          {p.video_url ? (
            <div className="ahero-media">
              <ReelPlayer url={p.video_url} title={p.title}>{p.cover_url && <img src={p.cover_url} alt="" />}<span className="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#0B1F3F" /></svg></span></ReelPlayer>
            </div>
          ) : p.cover_url ? (
            <div className="ahero-media"><img src={p.cover_url} alt="" /></div>
          ) : null}
        </div>
        <Curve />
      </section>

      <section className="band">
        <div className="wrap agrid">
          <article className="article-body">
            <Markdown text={p.body} className="article" />
          </article>
          <aside className="aside">
            {contents.length > 1 && (
              <nav className="toc" aria-label="In this guide">
                <b>In this guide</b>
                <ol>{contents.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.t}</a></li>)}</ol>
              </nav>
            )}
            <div className="aside-cta">
              <b>Want the numbers for your home?</b>
              <p>Free survey, itemised quote, no pressure.</p>
              <PostcodeStart />
              {c.service && <Link href={c.service} className="aside-link">{c.serviceName} →</Link>}
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && (
        <section className="band soft">
          <div className="wrap">
            <div className="section-head">
              <div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Keep reading</span><h2>More insights</h2></div>
              <Link href="/insights" className="btn btn-line btn-sm">All insights →</Link>
            </div>
            <div className="igrid">{more.map((m) => <InsightCard key={m.slug} p={m} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
