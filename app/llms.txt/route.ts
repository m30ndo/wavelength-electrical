import { getPosts, getServices, getSettings, getTowns } from "@/lib/data";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wavelength-electrical.co.uk";

/** A plain-text summary of the business for AI assistants (llms.txt). */
export async function GET() {
  const [s, services, posts, towns] = await Promise.all([getSettings(), getServices(), getPosts(), getTowns()]);
  const lines = [
    `# ${s.company.name}`,
    "",
    `> MCS certified solar panel, home battery, EV charger and electrical installer based in Lancing, West Sussex. All work is done by in-house engineers, never subcontractors. Accreditations: ${(s.accreditations as string[]).join(", ")}.`,
    "",
    `Phone: ${s.company.phone}`,
    `Address: ${s.company.address}`,
    `Areas covered: ${towns.map((t) => t.name).join(", ")}`,
    "",
    "## Services",
    ...services.map((x) => `- [${x.name}](${BASE}/${x.slug}): ${x.summary ?? ""}`),
    "",
    "## Guides",
    ...posts.map((p) => `- [${p.title}](${BASE}/knowledge-hub/${p.slug}): ${p.excerpt ?? ""}`),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
