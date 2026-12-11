import Link from "next/link";
import { BoltMascot, CHARACTER_FOR } from "./Characters";
import { Curve } from "./Curve";
import { HeroWaves } from "./home/HeroWaves";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

type Crumb = { href: string; label: string };

/** Inner-page hero: royal blue with moving waves, breadcrumbs, fact chips and a character on the right. */
export function PageHero({ eyebrow, title, lead, icon, chips, crumbs, children }: {
  eyebrow: string; title: string; lead?: string; icon?: string; chips?: string[]; crumbs?: Crumb[]; children?: React.ReactNode;
}) {
  const Art = (icon && CHARACTER_FOR[icon]) || BoltMascot;
  return (
    <section className="phero has-curve">
      <HeroWaves />
      <span className="blob" style={{ width: 520, height: 520, right: -140, top: -180 }} />
      <div className="wrap phero-grid">
        <div>
          {crumbs && (
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              {crumbs.map((c) => <span key={c.href}> / <Link href={c.href}>{c.label}</Link></span>)}
            </nav>
          )}
          <span className="eyebrow" style={{ color: "var(--volt)" }}>{eyebrow}</span>
          <h1 style={{ marginTop: 14, maxWidth: "15em" }}>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {chips && chips.length > 0 && (
            <ul className="phero-chips">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
          )}
          {children}
        </div>
        <div className="art phero-art">
          <Art size={320} />
        </div>
      </div>
      <Curve />
      {crumbs && crumbs.length > 0 && !crumbs[0].href.startsWith("/areas") && !/^\/(solar|battery|ev-|heat|electrical)/.test(crumbs[0].href) && <JsonLd data={breadcrumbLd(crumbs.map((c) => ({ name: c.label, path: c.href })))} />}
    </section>
  );
}
