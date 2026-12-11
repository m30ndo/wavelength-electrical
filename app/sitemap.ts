import type { MetadataRoute } from "next";
import { getPosts, getServices, getTowns } from "@/lib/data";
import { SITE } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts, towns] = await Promise.all([getServices(), getPosts(), getTowns()]);
  const now = new Date();
  const latestPost = posts[0]?.published_at ? new Date(posts[0].published_at) : now;
  const fixed: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"], ["/find", 0.8, "monthly"], ["/insights", 0.8, "weekly"], ["/our-systems", 0.7, "monthly"],
    ["/recent-work", 0.7, "weekly"], ["/about", 0.6, "monthly"], ["/team", 0.5, "monthly"], ["/contact", 0.6, "yearly"],
  ];
  return [
    ...fixed.map(([p, priority, changeFrequency]) => ({ url: `${SITE}${p}`, lastModified: p === "/insights" ? latestPost : now, changeFrequency, priority })),
    ...services.map((s) => ({ url: `${SITE}/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: s.featured ? 0.95 : 0.85 })),
    ...posts.map((p) => ({ url: `${SITE}/insights/${p.slug}`, lastModified: p.published_at ? new Date(p.published_at) : now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...towns.map((t) => ({ url: `${SITE}/areas/${t.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
