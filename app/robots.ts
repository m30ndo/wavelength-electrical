import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wavelength-electrical.co.uk";

/** Search engines and AI assistants are welcome everywhere except the back office. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/hub"] }],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
