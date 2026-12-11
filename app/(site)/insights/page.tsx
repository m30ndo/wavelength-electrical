import Link from "next/link";
import { getPosts } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { EnergyRule } from "@/components/EnergyRule";
import { CtaBand } from "@/components/Blocks";
import { InsightCard } from "@/components/insights/InsightCard";
import { Icon } from "@/components/Icon";
import { cat } from "@/lib/insights";

export const metadata = {
  title: "Insights: Solar, Heat Pump, Battery & EV Guides",
  alternates: { canonical: "/insights" },
  description: "Plain-English guides to solar panels, home batteries, heat pumps, EV charging, grants and energy prices, written by Wavelength's engineers in Lancing.",
};

export default async function Insights({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const [{ c }, posts] = await Promise.all([searchParams, getPosts()]);
  const cats = Array.from(new Set(posts.map((p) => p.category)));
  const shown = c ? posts.filter((p) => p.category === c) : posts;
  const [lead, ...rest] = shown;
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Going electric, honestly explained"
        lead="Straight answers on solar, batteries, heat pumps, EV charging and the grants that help pay for them. Every guide starts with the short answer."
        icon="bulb"
        crumbs={[{ href: "/insights", label: "Insights" }]}
        chips={[`${posts.length} guides`, "Written by our engineers", "Figures checked and dated"]}
      />
      <section className="band">
        <div className="wrap">
          <nav className="chips-nav" aria-label="Topics">
            <Link href="/insights" className={!c ? "on" : ""} scroll={false}>All topics</Link>
            {cats.map((x) => (
              <Link key={x} href={`/insights?c=${encodeURIComponent(x)}`} className={c === x ? "on" : ""} scroll={false}>
                <Icon name={cat(x).icon} size={20} variant="bare" /> {x}
              </Link>
            ))}
          </nav>
          <EnergyRule className="steps-rule" />
          {lead ? (
            <>
              <div className="rv" style={{ marginBottom: 24 }}><InsightCard p={lead} big /></div>
              <div className="igrid">
                {rest.map((p) => <div key={p.slug} className="rv"><InsightCard p={p} /></div>)}
              </div>
            </>
          ) : (
            <p className="muted">No guides in this topic yet.</p>
          )}
        </div>
      </section>
      <CtaBand title="Got a question we haven't answered?" text="Call an engineer on 01903 366473, or start a free quote and ask us at your survey." />
    </>
  );
}
