import { notFound } from "next/navigation";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { getProducts, getProjects, getService, getServices, getSettings, getVideos, CATEGORY_LABELS } from "@/lib/data";
import { VideoRail } from "@/components/home/VideoRail";
import { PageHero } from "@/components/PageHero";
import { Faqs, Markdown } from "@/components/Blocks";
import { EXTRAS } from "@/lib/serviceExtras";
import { SERVICE_GALLERY, photoFor, priceFor } from "@/lib/photos";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd, abs, breadcrumbLd, BUSINESS_ID } from "@/lib/seo";

const CATS: Record<string, string[]> = { "solar-panels": ["solar_panel", "inverter"], "battery-storage": ["battery"], "ev-charging": ["ev_charger"], "heat-pumps": ["heat_pump"] };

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
  const [products, projects, services, settings, videos] = await Promise.all([getProducts(), getProjects(slug), getServices(), getSettings(), getVideos(slug)]);
  const guide = (settings as Record<string, unknown>).price_guide as Record<string, unknown> | undefined;
  const price = priceFor(guide, slug);
  const kit = products.filter((p) => (CATS[slug] ?? []).includes(p.category)).slice(0, 4);
  const x = EXTRAS[slug];
  const others = services.filter((o) => o.slug !== slug);
  const gallery = [
    ...projects.flatMap((p) => p.photos ?? []).map((u) => u.replace("/seed/", "/photos/")),
    ...(SERVICE_GALLERY[slug] ?? []),
  ].filter((u, i, a) => a.indexOf(u) === i).slice(0, 4);
  const tel = `tel:${settings.company.phone.replace(/\s/g, "")}`;

  return (
    <>
      <PageHero eyebrow="Trusted local installers" title={s.hero_title ?? s.name} lead={s.summary} image={photoFor(slug, s.image_url)} chips={x?.chips} crumbs={[{ href: `/${slug}`, label: s.name }]}>
        <div className="hero-btns">
          <a href="#quote" className="btn x-btn x-btn-volt"><span>Get a free quote</span><b aria-hidden="true">→</b></a>
          <a href={tel} className="btn btn-line">Call {settings.company.phone}</a>
        </div>
      </PageHero>

      {price && (
        <section className="band tight">
          <div className="wrap">
            <Reveal className="price-panel">
              <div>
                <span className="tag-leaf">Price guide</span>
                <p className="pp-from">From <b>{price.from}</b></p>
                {price.typical && <p className="pp-typ">{price.typical}</p>}
              </div>
              {price.range && <div className="pp-range"><small>Most homes pay</small><b>{price.range}</b></div>}
              <div className="pp-cta">
                <p>{typeof guide?.note === "string" ? guide.note : "Your exact price comes after a free survey."}</p>
                <a href="#quote" className="btn x-btn x-btn-line"><span>Get my exact price</span><b aria-hidden="true">→</b></a>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap split">
          <div>
            <span className="tag-leaf">Why it&rsquo;s worth it</span>
            <h2>{s.name} in a nutshell</h2>
            <ul className="big-ticks dark">{s.benefits.slice(0, 5).map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
          <div className="gallery4">
            {gallery.map((g, i) => <img key={g} src={g} alt={i === 0 ? `${s.name} fitted by Wavelength Electrical` : ""} loading="lazy" />)}
          </div>
        </div>
      </section>

      {x && (
        <section className="band cream">
          <div className="wrap">
            <div className="head-c"><span className="tag-leaf">What&rsquo;s included</span><h2>No surprises, start to finish</h2></div>
            <ol className="steps3 five">
              {x.included.map(([t, d], i) => <li key={t}><span>{i + 1}</span><b>{t}</b><p>{d}</p></li>)}
            </ol>
          </div>
        </section>
      )}

      {videos.length > 0 && <VideoRail videos={videos} />}

      {kit.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="section-head">
              <div className="head-l"><span className="tag-leaf">The kit we fit</span><h2>Brands we trust</h2></div>
              <Link href="/our-systems" className="btn btn-line btn-sm">All our systems →</Link>
            </div>
            <div className="kit-row">
              {kit.map((p, i) => (
                <div key={p.id ?? i} className="kit-mini">
                  <BrandLogo brand={p.brand} url={p.logo_url} />
                  <b>{p.brand}</b>
                  <small>{p.model || CATEGORY_LABELS[p.category]}</small>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.body && (
        <section className="band soft-top">
          <div className="wrap split">
            <details className="more">
              <summary>Read more about {s.name.toLowerCase()}</summary>
              <Markdown text={s.body} />
            </details>
            {s.faqs && s.faqs.length > 0 && <Faqs items={s.faqs} />}
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap">
          <div className="head-c"><span className="tag-leaf">Works well with</span><h2>More from your local team</h2></div>
          <div className="pair-row">
            {others.map((o) => {
              const p = priceFor(guide, o.slug);
              return (
                <Link key={o.slug} href={`/${o.slug}`} className="pair-card">
                  <img src={photoFor(o.slug, o.image_url)} alt="" loading="lazy" />
                  <b>{o.name}</b>
                  {p && <small>from {p.from}</small>}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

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
