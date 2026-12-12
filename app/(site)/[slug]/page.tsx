import { notFound } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import Link from "next/link";
import { getPosts, getProducts, getProjects, getService, getServices, getVideos, CATEGORY_LABELS } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { PostcodeStart } from "@/components/PostcodeStart";
import { CtaBand, Faqs, Markdown, ProjectCard } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { CHARACTER_FOR, SunPanel } from "@/components/Characters";
import { ServiceFlow } from "@/components/service/ServiceFlow";
import { InsightCard } from "@/components/insights/InsightCard";
import { VideoRail } from "@/components/home/VideoRail";
import { EXTRAS } from "@/lib/serviceExtras";
import { EnergyRule } from "@/components/EnergyRule";
import { JsonLd, abs, breadcrumbLd, BUSINESS_ID } from "@/lib/seo";

const TECH: Record<string, string> = { "solar-panels": "solar", "battery-storage": "battery", "ev-charging": "ev", "heat-pumps": "heatpump", electrical: "electrical" };
const CATS: Record<string, string[]> = { "solar-panels": ["solar_panel", "inverter", "mounting"], "battery-storage": ["battery"], "ev-charging": ["ev_charger"], "heat-pumps": ["heat_pump"] };
const BENEFIT_ICONS = ["pound", "home", "shield", "star", "team", "wave"];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = await getService((await params).slug);
  if (!s) return {};
  const title = (s.seo_title ?? `${s.name} in Sussex`).replace(/\s*\|\s*Wavelength Electrical\s*$/i, "");
  const description = s.seo_description ?? s.summary;
  return { title, description, alternates: { canonical: `/${s.slug}` }, openGraph: { title, description, url: `/${s.slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) notFound();
  const [products, videos, projects, posts, services] = await Promise.all([getProducts(), getVideos(slug), getProjects(slug), getPosts(), getServices()]);
  const kit = products.filter((p) => (CATS[slug] ?? []).includes(p.category));
  const x = EXTRAS[slug];
  const related = x ? posts.filter((p) => x.insightCats.includes(p.category)).sort((a, b) => x.insightCats.indexOf(a.category) - x.insightCats.indexOf(b.category)).slice(0, 3) : [];
  const Art = CHARACTER_FOR[s.icon] ?? SunPanel;
  const others = services.filter((o) => o.slug !== slug);

  const sections = [
    ["overview", "Overview"], ["how", "How it works"], ["details", "The details"],
    ...(kit.length ? [["kit", "The kit"]] : []), ...(s.faqs?.length ? [["faqs", "FAQs"]] : []), ...(related.length ? [["insights", "Insights"]] : []),
  ];

  return (
    <>
      <PageHero eyebrow={s.tagline ?? s.name} title={s.hero_title ?? s.name} lead={s.summary} icon={s.icon} chips={x?.chips} crumbs={[{ href: `/${slug}`, label: s.name }]}>
        <div style={{ marginTop: 26 }}><PostcodeStart label={`Check your home for ${s.name.toLowerCase()}`} tech={TECH[slug]} /></div>
      </PageHero>

      <nav className="subnav" aria-label="On this page">
        <div className="wrap">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          <Link href={`/find?tech=${TECH[slug] ?? ""}`} className="btn btn-volt btn-sm">Free quote</Link>
        </div>
      </nav>

      <section className="band" id="overview">
        <div className="wrap">
          <div className="section-head rv">
            <div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Why it's worth it</span><h2>Why homeowners choose us for {s.name.toLowerCase()}</h2></div>
          </div>
          <EnergyRule className="steps-rule" />
          <div className="benefits">
            {s.benefits.map((b, i) => (
              <div key={b} className="benefit rv">
                <Icon name={BENEFIT_ICONS[i % BENEFIT_ICONS.length]} size={52} variant={i === 0 ? "volt" : "dark"} />
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {x && <ServiceFlow title={x.flowTitle} nodes={x.flow} />}

      <section className="band" id="details">
        <div className="wrap sgrid">
          <div className="sbody rv">
            <span className="eyebrow">The details</span>
            <h2 style={{ margin: "12px 0 8px" }}>{s.name}, explained</h2>
            <Markdown text={s.body} />
          </div>
          <aside className="sside">
            {x && (
              <div className="scard right-for">
                <div className="scard-art"><Art size={150} /></div>
                <h3>Is it right for my home?</h3>
                <p className="muted" style={{ fontSize: 15 }}>It's a good fit if you can tick a few of these:</p>
                <ul className="list-check">{x.rightFor.map((r) => <li key={r}>{r}</li>)}</ul>
                <Link href={`/find?tech=${TECH[slug] ?? ""}`} className="btn btn-royal" style={{ marginTop: 18 }}>Check my home in 2 minutes</Link>
              </div>
            )}
            {x && (
              <div className="scard included">
                <h3>What's included</h3>
                <ol>{x.included.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
              </div>
            )}
          </aside>
        </div>
      </section>

      {kit.length > 0 && (
        <section className="band soft" id="kit">
          <div className="wrap">
            <div className="section-head rv">
              <div style={{ display: "grid", gap: 12 }}><span className="eyebrow">The kit we fit</span><h2>Chosen on purpose, not on price</h2></div>
              <Link href="/our-systems" className="btn btn-line btn-sm">Our systems →</Link>
            </div>
            <div className="kit-grid">
              {kit.map((p, i) => (
                <article key={p.id ?? i} className="kit-card rv">
                  <div className="kit-top">
                    <div>
                      <BrandLogo brand={p.brand} url={p.logo_url} />
                      <span className="eyebrow">{CATEGORY_LABELS[p.category]}</span>
                      <h3>{p.brand}</h3>
                      {p.model && <span className="muted">{p.model}</span>}
                    </div>
                    {p.image_url ? <img src={p.image_url} alt="" /> : <span className="pill">Preferred</span>}
                  </div>
                  <div className="kit-cols">
                    <div><b>For you</b><p>{p.for_you}</p></div>
                    <div><b>Why we fit it</b><p>{p.why_we_fit}</p></div>
                  </div>
                  {p.warranty && <p className="muted" style={{ fontSize: 14 }}>Warranty: {p.warranty}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {videos.length > 0 && <VideoRail videos={videos} />}

      {projects.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="section-head rv"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Recent work</span><h2>{s.name} we've fitted</h2></div><Link href="/recent-work" className="btn btn-line btn-sm">All recent work →</Link></div>
            <div className="grid g4">{projects.slice(0, 4).map((p, i) => <ProjectCard key={p.id ?? i} p={p} />)}</div>
          </div>
        </section>
      )}

      {s.faqs && s.faqs.length > 0 && (
        <section className="band soft" id="faqs">
          <div className="wrap grid g2" style={{ gap: 48 }}>
            <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
              <span className="eyebrow">Questions</span>
              <h2>{s.name}: your questions answered</h2>
              <p className="lead">Can't see yours? Call an engineer on 01903 366473.</p>
            </div>
            <Faqs items={s.faqs} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="band" id="insights">
          <div className="wrap">
            <div className="section-head rv"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Insights</span><h2>Read before you decide</h2></div><Link href="/insights" className="btn btn-line btn-sm">All insights →</Link></div>
            <div className="igrid">{related.map((p) => <InsightCard key={p.slug} p={p} />)}</div>
          </div>
        </section>
      )}

      <section className="band soft">
        <div className="wrap">
          <div className="section-head"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Works well with</span><h2>Make it part of an electric home</h2></div></div>
          <div className="pair-grid">
            {others.map((o) => {
              const A = CHARACTER_FOR[o.icon] ?? SunPanel;
              return (
                <Link key={o.slug} href={`/${o.slug}`} className="pair tilt">
                  <A size={120} />
                  <b>{o.name}</b>
                  <span>{o.tagline}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand title={`Get a free ${s.name.toLowerCase()} survey`} />
      <JsonLd data={[
        breadcrumbLd([{ name: s.name, path: `/${slug}` }]),
        {
          "@context": "https://schema.org", "@type": "Service", "@id": abs(`/${slug}#service`),
          name: s.seo_title ?? s.name, serviceType: s.name, description: s.seo_description ?? s.summary, url: abs(`/${slug}`),
          provider: { "@id": BUSINESS_ID }, areaServed: { "@type": "AdministrativeArea", name: "Sussex" },
        },
      ]} />
    </>
  );
}
