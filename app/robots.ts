import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

/** Search engines and AI assistants are welcome everywhere except the back office. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/hub", "/hub/"] }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
