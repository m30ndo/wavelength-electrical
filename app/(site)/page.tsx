import Link from "next/link";
import { getFaqs, getPosts, getProducts, getProjects, getReviews, getServices, getSettings, getVideos } from "@/lib/data";
import { HeroWaves } from "@/components/home/HeroWaves";
import { VideoRail } from "@/components/home/VideoRail";
import { HowTrack } from "@/components/home/HowTrack";
import { BigReviews } from "@/components/home/BigReviews";
import { EnergyRule } from "@/components/EnergyRule";
import { PostcodeStart } from "@/components/PostcodeStart";
import { CtaBand, Faqs, ProjectCard } from "@/components/Blocks";
import { BatteryBuddy, BoltMascot, CHARACTER_FOR, ChargerBuddy, HomeScene, SunPanel } from "@/components/Characters";
import { Curve } from "@/components/Curve";
import { StickyBar } from "@/components/StickyBar";

export default async function Home() {
  const [settings, services, videos, projects, reviews, posts, faqs, products] = await Promise.all([
    getSettings(), getServices(), getVideos(), getProjects(), getReviews(), getPosts(), getFaqs(), getProducts(),
  ]);
  const brands = Array.from(new Set([...products.filter((p) => p.category !== "mounting").map((p) => p.brand).filter(Boolean), "SolarEdge", "Tesla", "Sigenergy", "Hypervolt", "Ohme", "myenergi"]));
  const marquee = [...brands, ...(settings.accreditations as string[]).map((a) => (a === "Fully insured" ? a : `${a} certified`))];
  const h = settings.home;
  const [before, after] = h.title.includes(h.highlight) ? [h.title.replace(h.highlight, ""), h.highlight] : [h.title, ""];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: settings.company.name,
    telephone: settings.company.phone,
    address: { "@type": "PostalAddress", streetAddress: "Unit 5, Winston Business Centre, 43 Chartwell Road", addressLocality: "Lancing", postalCode: "BN15 8TU", addressCountry: "GB" },
    areaServed: "West Sussex",
  };

  const why = [
    { Art: SunPanel, title: "Make your own power.", text: "A solar system designed around your roof, with your projected savings shown before you commit.", href: "/solar-panels", cta: "Explore solar" },
    { Art: BatteryBuddy, title: "Keep the sunshine for later.", text: "Store what your panels make by day and use it all evening, or keep the lights on in a power cut.", href: "/battery-storage", cta: "Explore batteries" },
    { Art: ChargerBuddy, title: "Fill up on your driveway.", text: "A smart charger that tops up your car on the cheapest rates, or straight from your own solar.", href: "/ev-charging", cta: "Explore EV chargers" },
    { Art: BoltMascot, title: "One team, start to finish.", text: "Survey, design, install and aftercare by our own engineers from Lancing. Never subcontractors.", href: "/team", cta: "Meet the team" },
  ];

  return (
    <>
      <StickyBar rating={settings.google_rating} />

      <section className="hero2 has-curve">
        <HeroWaves />
        <span className="blob" style={{ width: 620, height: 620, right: -120, top: -160 }} />
        <div className="wrap hero2-grid">
          <div>
            <span className="rating-chip"><span className="stars">★★★★★</span> {settings.google_rating.label} on Google · {settings.google_rating.count} reviews</span>
            <h1 style={{ marginTop: 22 }}>
              {before}
              <em>{after}</em>
            </h1>
            <p className="lead">{h.subtitle}</p>
            <PostcodeStart label={h.finder_title} />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
              {(settings.accreditations as string[]).map((a) => (
                <span key={a} style={{ font: "700 13px var(--text)", color: "#fff", border: "1px solid rgba(255,255,255,.3)", borderRadius: 99, padding: "6px 12px" }}>✓ {a}</span>
              ))}
            </div>
          </div>
          <HomeScene className="scene" />
        </div>
        <Curve />
      </section>

      <div className="marq" aria-label={`Brands and accreditations: ${marquee.join(", ")}`}>
        <div aria-hidden="true">
          {[...marquee, ...marquee].map((b, i) => <span key={i}>{b}</span>)}
        </div>
      </div>

      <section className="band">
        <div className="wrap">
          <div style={{ maxWidth: 760, marginBottom: 40 }}>
            <span className="eyebrow">Why Wavelength</span>
            <h2 style={{ marginTop: 12 }}>Clean power for your home, fitted by people who love it.</h2>
          </div>
          <div className="grid g2" style={{ gap: 24 }}>
            {why.map(({ Art, title, text, href, cta }) => (
              <article key={title} className="feature-card">
                <div className="art"><Art size={230} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href={href} className="btn btn-outline btn-sm">{cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap"><EnergyRule /></div>
      <section className="band white">
        <div className="wrap">
          <div className="section-head">
            <div style={{ display: "grid", gap: 12 }}>
              <span className="eyebrow">Home energy tech</span>
              <h2>What would you like to power up?</h2>
            </div>
            <Link href="/find" className="btn btn-royal">Find my energy tech</Link>
          </div>
          <div className="bento">
            {services.map((sv, i) => {
              const Art = CHARACTER_FOR[sv.icon] ?? SunPanel;
              return (
                <Link key={sv.slug} href={`/${sv.slug}`} className={`tile t${Math.min(i + 1, 5)} tilt rv`}>
                  {sv.featured && <span className="tag">Our speciality</span>}
                  <div className="ic"><Art size={i === 0 ? 320 : 170} /></div>
                  <h3>{sv.name}</h3>
                  {sv.tagline && !(sv.featured && /speciality/i.test(sv.tagline)) && <p>{sv.tagline}</p>}
                  <span className="go">Explore <i>→</i></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="panel-bold">
            <span className="blob" style={{ width: 420, height: 420, right: -80, bottom: -160, opacity: 0.4 }} />
            <div style={{ position: "relative" }}>
              <span className="eyebrow">Solar + battery</span>
              <h2 style={{ marginTop: 12 }}>Designed as one system, around how you live.</h2>
              <ul>
                <li>Panels sized to your roof and your real usage</li>
                <li>A battery that stores daytime solar for the evening</li>
                <li>Charging on cheaper overnight rates, set up for you</li>
                <li>Backup options to keep key circuits on in a power cut</li>
              </ul>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/find?tech=solar" className="btn btn-volt">Check my home</Link>
                <Link href="/our-systems" className="btn btn-ghost">The kit we fit</Link>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "end", gap: 0, position: "relative" }}>
              <SunPanel size={300} />
              <BatteryBuddy size={230} />
            </div>
          </div>
        </div>
      </section>

      <HowTrack />

      <VideoRail videos={videos} instagram={settings.social.instagram || undefined} />

      <div className="wrap" style={{ paddingBlock: 8 }}><EnergyRule /></div>
      <BigReviews reviews={reviews} rating={settings.google_rating} />

      {projects.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="section-head">
              <div style={{ display: "grid", gap: 12 }}>
                <span className="eyebrow">Recent work</span>
                <h2>Fresh off the scaffold.</h2>
              </div>
              <Link href="/recent-work" className="btn btn-outline btn-sm">See all recent work →</Link>
            </div>
            <div className="grid g4">{projects.slice(0, 4).map((p, i) => <ProjectCard key={p.id ?? i} p={p} />)}</div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="band white">
          <div className="wrap">
            <div className="section-head">
              <div style={{ display: "grid", gap: 12 }}>
                <span className="eyebrow">Insights</span>
                <h2>Going electric, honestly explained.</h2>
              </div>
              <Link href="/insights" className="btn btn-outline btn-sm">All insights →</Link>
            </div>
            <div className="grid g3">
              {posts.slice(0, 3).map((p) => (
                <Link key={p.slug} href={`/insights/${p.slug}`} className="card" style={{ padding: 0, overflow: "hidden", textDecoration: "none", color: "inherit" }}>
                  {p.cover_url && <img src={p.cover_url} alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} loading="lazy" />}
                  <div style={{ padding: 24, display: "grid", gap: 8 }}>
                    <span className="eyebrow">{p.category}</span>
                    <h3 style={{ fontSize: 21 }}>{p.title}</h3>
                    <p className="muted" style={{ fontSize: 15 }}>{p.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap grid g2" style={{ gap: 48 }}>
          <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
            <span className="eyebrow">Questions</span>
            <h2>Good to know.</h2>
            <p className="lead">Can't see your question? Call {settings.company.phone} and speak to an engineer.</p>
            <BoltMascot size={150} />
          </div>
          <Faqs items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
