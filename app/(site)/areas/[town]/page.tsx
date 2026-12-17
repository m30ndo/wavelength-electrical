import { notFound } from "next/navigation";
import { getProjects, getServices, getTown, getTowns } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { CtaBand, Markdown, ProjectCard, TechTile } from "@/components/Blocks";
import Link from "next/link";
import { JsonLd, abs, breadcrumbLd, BUSINESS_ID } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ town: string }> }) {
  const t = await getTown((await params).town);
  if (!t) return {};
  const title = `Solar Panels, Batteries & EV Chargers in ${t.name}`;
  const description = `MCS certified solar panels, home batteries, EV chargers and heat pumps in ${t.name}, fitted by our own engineers from nearby Lancing. Free survey and itemised quote.`;
  return { title, description, alternates: { canonical: `/areas/${t.slug}` }, openGraph: { title, description, url: `/areas/${t.slug}` } };
}

export default async function TownPage({ params }: { params: Promise<{ town: string }> }) {
  const { town } = await params;
  const [t, services, projects, towns] = await Promise.all([getTown(town), getServices(), getProjects(), getTowns()]);
  if (!t) notFound();
  const local = projects.filter((p) => p.town?.toLowerCase() === t.name.toLowerCase());
  return (
    <>
      <PageHero eyebrow={`Serving ${t.name}`} title={`Solar panels, batteries and EV chargers in ${t.name}`} lead={t.intro} icon="solar" crumbs={[{ href: `/areas/${t.slug}`, label: t.name }]} chips={["Local, Lancing-based team", "Free surveys", "MCS certified"]} />
      <section className="band">
        <div className="wrap grid g2" style={{ gap: 48, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 16 }}>
            {t.body ? <Markdown text={t.body} /> : <p className="lead">We're a short drive away in Lancing, so surveys, installs and aftercare in {t.name} are all handled by our own team.</p>}
          </div>
          <div className="quote-mini">
            <img src="/photos/van.jpg" alt="" loading="lazy" />
            <div><b>Need a hand in {t.name}?</b><p>We&rsquo;re just down the road in Lancing.</p><a href="#quote" className="btn btn-leaf btn-sm">Get a free quote</a></div>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap grid g5">{services.map((s) => <TechTile key={s.slug} href={`/${s.slug}`} icon={s.icon} name={s.name} text={s.tagline} feature={s.featured} />)}</div>
      </section>
      {local.length > 0 && (
        <section className="band">
          <div className="wrap">
            <h2 style={{ marginBottom: 24 }}>Recent installs in {t.name}</h2>
            <div className="grid g3">{local.map((p, i) => <ProjectCard key={p.id ?? i} p={p} />)}</div>
          </div>
        </section>
      )}
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <span className="eyebrow" style={{ width: "100%" }}>Nearby</span>
          {towns.filter((x) => x.slug !== t.slug).map((x) => <Link key={x.slug} className="btn btn-line btn-sm" href={`/areas/${x.slug}`}>{x.name}</Link>)}
        </div>
      </section>
      <CtaBand title={`Get a free survey in ${t.name}`} />
      <JsonLd data={[
        breadcrumbLd([{ name: t.name, path: `/areas/${t.slug}` }]),
        { "@context": "https://schema.org", "@type": "Service", name: `Solar panels, batteries and EV chargers in ${t.name}`, url: abs(`/areas/${t.slug}`), provider: { "@id": BUSINESS_ID }, areaServed: { "@type": "City", name: t.name } },
      ]} />
    </>
  );
}
