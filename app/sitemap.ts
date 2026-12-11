import type { MetadataRoute } from "next";
import { getPosts, getServices, getTowns } from "@/lib/data";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wavelength-electrical.co.uk";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts, towns] = await Promise.all([getServices(), getPosts(), getTowns()]);
  const fixed = ["", "/find", "/our-systems", "/team", "/about", "/recent-work", "/knowledge-hub", "/contact"];
  return [
    ...fixed.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${BASE}/${s.slug}`, priority: s.featured ? 0.95 : 0.8 })),
    ...posts.map((p) => ({ url: `${BASE}/knowledge-hub/${p.slug}`, lastModified: p.published_at ?? undefined, priority: 0.6 })),
    ...towns.map((t) => ({ url: `${BASE}/areas/${t.slug}`, priority: 0.6 })),
  ];
}
