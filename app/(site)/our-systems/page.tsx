import BrandLogo from "@/components/BrandLogo";
import Link from "next/link";
import { getProducts, CATEGORY_LABELS } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { CtaBand } from "@/components/Blocks";

export const metadata = { title: "Our Systems: The Solar Panels, Batteries & Chargers We Fit", description: "The solar panels, inverters, home batteries and EV chargers we install, from brands like SolarEdge, Tesla, Sigenergy and myenergi, and why we chose them.", alternates: { canonical: "/our-systems" } };

const TABS = [
  { id: "solar", label: "Panels & mounting", icon: "solar", cats: ["solar_panel", "inverter", "mounting"] },
  { id: "battery", label: "Batteries & inverters", icon: "battery", cats: ["battery"] },
  { id: "ev", label: "EV chargers", icon: "ev", cats: ["ev_charger"] },
  { id: "heat", label: "Heat pumps", icon: "heatpump", cats: ["heat_pump"] },
];

export default async function OurSystems({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const [{ tab }, products] = await Promise.all([searchParams, getProducts()]);
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];
  const shown = products.filter((p) => active.cats.includes(p.category));
  return (
    <>
      <PageHero eyebrow="Our systems" title="Why we choose the kit on your quote" lead="Not the cheapest, not whatever's in stock: the equipment we trust on our customers' homes, and why." icon="battery" crumbs={[{ href: "/our-systems", label: "Our systems" }]} chips={["Brands we trust", "Itemised on every quote", "Warranties explained"]} />
      <section className="band">
        <div className="wrap">
          <nav className="tabs" aria-label="Product categories">
            {TABS.map((t) => (
              <Link key={t.id} href={`/our-systems?tab=${t.id}`} className={t.id === active.id ? "on" : ""} aria-current={t.id === active.id ? "page" : undefined}>
                <Icon name={t.icon} size={24} variant="bare" /> {t.label}
              </Link>
            ))}
          </nav>
          {shown.length === 0 ? (
            <p className="muted">We'll add our preferred {active.label.toLowerCase()} here soon. Ask us at your survey.</p>
          ) : (
            <div className="grid g2">
              {shown.map((p, i) => (
                <article key={p.id ?? i} className="card" style={{ display: "grid", gap: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12 }}>
                    <div>
                      <BrandLogo brand={p.brand} url={p.logo_url} />
                      <span className="eyebrow">{CATEGORY_LABELS[p.category]}</span>
                      <h3 style={{ fontSize: 24, marginTop: 6 }}>{p.brand}</h3>
                      <span className="muted">{p.model}</span>
                    </div>
                    {p.image_url ? <img src={p.image_url} alt="" style={{ width: 96, height: 96, objectFit: "contain" }} /> : <span className="pill">Preferred</span>}
                  </div>
                  <div className="grid g2" style={{ gap: 10 }}>
                    <div style={{ background: "#eef3fc", borderRadius: 12, padding: 14 }}><b style={{ font: "800 11px var(--head)", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--royal)" }}>For you</b><p style={{ marginTop: 4 }}>{p.for_you}</p></div>
                    <div style={{ background: "var(--soft)", borderRadius: 12, padding: 14 }}><b style={{ font: "800 11px var(--head)", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--mute)" }}>Why we fit it</b><p style={{ marginTop: 4 }}>{p.why_we_fit}</p></div>
                  </div>
                  {p.warranty && <p className="muted" style={{ fontSize: 14 }}>Warranty: {p.warranty}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand title="Get a quote with kit you can trust" />
    </>
  );
}
