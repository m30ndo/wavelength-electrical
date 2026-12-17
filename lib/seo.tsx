import type { Service, Settings, Town } from "./data";

/** The live address of the site. Set NEXT_PUBLIC_SITE_URL in Vercel to the real domain. */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wavelength-electrical.co.uk").replace(/\/$/, "");
export const abs = (path = "/") => (path.startsWith("http") ? path : `${SITE}${path.startsWith("/") ? "" : "/"}${path}`);
export const BUSINESS_ID = `${SITE}/#business`;

/** Our local business, as structured data. Shown on every page. */
export function businessLd(s: Settings, services: Service[], towns: Town[]) {
  const c = s.company as Record<string, string>;
  const social = Object.values((s.social ?? {}) as Record<string, string>).filter((u) => typeof u === "string" && u.startsWith("http"));
  return {
    "@context": "https://schema.org",
    "@type": ["Electrician", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: c.name,
    legalName: c.legal,
    url: SITE,
    logo: abs("/logo-512.png"),
    image: abs("/opengraph-image"),
    telephone: c.phone,
    ...(c.email ? { email: c.email } : {}),
    ...(c.vat ? { vatID: `GB${c.vat}` } : {}),
    address: { "@type": "PostalAddress", streetAddress: "Unit 5, Winston Business Centre, 43 Chartwell Road", addressLocality: "Lancing", addressRegion: "West Sussex", postalCode: "BN15 8TU", addressCountry: "GB" },
    areaServed: [{ "@type": "AdministrativeArea", name: "West Sussex" }, { "@type": "AdministrativeArea", name: "East Sussex" }, ...towns.map((t) => ({ "@type": "City", name: t.name }))],
    knowsAbout: ["Solar PV installation", "Home battery storage", "EV charger installation", "Air source heat pumps", "Domestic electrical work"],
    hasCredential: (s.accreditations as string[]).filter((a) => a !== "Fully insured").map((a) => ({ "@type": "EducationalOccupationalCredential", name: a })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.name, url: abs(`/${x.slug}`) } })),
    },
    ...(social.length ? { sameAs: social } : {}),
  };
}

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
