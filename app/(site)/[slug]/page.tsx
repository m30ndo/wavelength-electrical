import { notFound } from "next/navigation";
import Link from "next/link";
import { getProducts, getProjects, getService, getVideos, CATEGORY_LABELS } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { PostcodeStart } from "@/components/PostcodeStart";
import { CtaBand, Faqs, Markdown, ProjectCard, ReelCard } from "@/components/Blocks";

const TECH: Record<string, string> = { "solar-panels": "solar", "battery-storage": "battery", "ev-charging": "ev", "heat-pumps": "heatpump", electrical: "electrical" };
const CATS: Record<string, string[]> = { "solar-panels": ["solar_panel", "inverter", "mounting"], "battery-storage": ["battery"], "ev-charging": ["ev_charger"], "heat-pumps": ["heat_pump"] };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = await getService((await params).slug);
  if (!s) return {};
  return { title: s.seo_title ?? `${s.name} in Sussex`, description: s.seo_description ?? s.summary };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) notFound();
  const [products, videos, projects] = await Promise.all([getProducts(), getVideos(slug), getProjects(slug)]);
  const kit = products.filter((p) => (CATS[slug] ?? []).includes(p.category));

  return (
    <>
      <PageHero eyebrow={s.tagline ?? s.name} title={s.hero_title ?? s.name} lead={s.summary} icon={s.icon}>
        <div style={{ marginTop: 26 }}><PostcodeStart label={`Check your home for ${s.name.toLowerCase()}`} tech={TECH[slug]} /></div>
      </PageHero>

      <section className="band" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="card" style={{ display: "grid", gap: 14, padding: "28px 32px" }}>
            <h3>Why homeowners choose us</h3>
            <ul className="list-check" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", display: "grid" }}>{s.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid g2" style={{ gap: 56, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 16 }}>
            <span className="eyebrow">How it works</span>
            <h2>{s.name}, explained</h2>
            <Markdown text={s.body} />
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            {videos.slice(0, 2).map((v, i) => <ReelCard key={v.id ?? i} v={v} idx={i} />)}
            {videos.length === 0 && s.image_url && <img src={s.image_url} alt="" style={{ borderRadius: 24 }} />}
          </div>
        </div>
      </section>

      {kit.length > 0 && (
        <section className="band soft">
          <div className="wrap">
            <div className="section-head">
              <div style={{ display: "grid", gap: 12 }}><span className="eyebrow">The kit we fit</span><h2>Chosen on purpose, not on price</h2></div>
              <Link href="/our-systems" className="btn btn-line btn-sm">Our systems →</Link>
            </div>
            <div className="grid g3">
              {kit.map((p, i) => (
                <article key={p.id ?? i} className="card" style={{ display: "grid", gap: 10 }}>
                  <span className="eyebrow">{CATEGORY_LABELS[p.category]}</span>
                  <h3>{p.brand} <span className="muted" style={{ fontWeight: 600, fontSize: 15 }}>{p.model}</span></h3>
                  <p><b>For you:</b> {p.for_you}</p>
                  <p className="muted"><b>Why we fit it:</b> {p.why_we_fit}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="section-head"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Recent work</span><h2>{s.name} we've fitted</h2></div></div>
            <div className="grid g4">{projects.slice(0, 4).map((p, i) => <ProjectCard key={p.id ?? i} p={p} />)}</div>
          </div>
        </section>
      )}

      {s.faqs && s.faqs.length > 0 && (
        <section className="band soft">
          <div className="wrap grid g2" style={{ gap: 48 }}>
            <div style={{ display: "grid", gap: 12, alignContent: "start" }}><span className="eyebrow">Questions</span><h2>{s.name}: your questions</h2></div>
            <Faqs items={s.faqs} />
          </div>
        </section>
      )}
      <CtaBand title={`Get a free ${s.name.toLowerCase()} survey`} />
    </>
  );
}
