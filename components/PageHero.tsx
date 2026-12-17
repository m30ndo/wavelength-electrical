import Link from "next/link";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

type Crumb = { href: string; label: string };

const ICON_PHOTO: Record<string, string> = {
  solar: "/photos/drone.jpg", battery: "/photos/battery.jpg", ev: "/photos/garage.jpg", heatpump: "/photos/heatpump.jpg",
  bulb: "/photos/talk.jpg", electrical: "/photos/talk.jpg", team: "/photos/roof.jpg", home: "/photos/van.jpg",
};

/** Inner-page hero: calm cream band, short text on the left, a real photo on the right. No motion. */
export function PageHero({ eyebrow, title, lead, icon, image, chips, crumbs, children }: {
  eyebrow: string; title: string; lead?: string; icon?: string; image?: string | null; chips?: string[]; crumbs?: Crumb[]; children?: React.ReactNode;
}) {
  const photo = image || (icon && ICON_PHOTO[icon]) || "/photos/van.jpg";
  return (
    <section className="phero">
      <div className="wrap phero-grid">
        <div>
          {crumbs && (
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              {crumbs.map((c) => <span key={c.href}> / <Link href={c.href}>{c.label}</Link></span>)}
            </nav>
          )}
          <span className="tag-leaf">{eyebrow}</span>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {chips && chips.length > 0 && <ul className="ticks inline">{chips.map((c) => <li key={c}>{c}</li>)}</ul>}
          {children}
        </div>
        <div className="phero-photo">
          <img src={photo} alt="" />
        </div>
      </div>
      {crumbs && crumbs.length > 0 && !crumbs[0].href.startsWith("/areas") && !/^\/(solar|battery|ev-|heat|electrical)/.test(crumbs[0].href) && <JsonLd data={breadcrumbLd(crumbs.map((c) => ({ name: c.label, path: c.href })))} />}
    </section>
  );
}
