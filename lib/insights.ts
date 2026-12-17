import type { Post } from "./data";

/** Look and feel for each Insights category, plus the service page it leads to. */
export const CATEGORY: Record<string, { icon: string; bg: string; fg: string; service?: string; serviceName?: string }> = {
  "Going electric": { icon: "wave", bg: "#0032A1", fg: "#fff", service: "/contact", serviceName: "Get a free quote" },
  "Heat pumps": { icon: "heatpump", bg: "#2B7DE1", fg: "#fff", service: "/heat-pumps", serviceName: "Heat pumps" },
  Solar: { icon: "solar", bg: "#F8EC62", fg: "#0B1F3F", service: "/solar-panels", serviceName: "Solar panels" },
  Batteries: { icon: "battery", bg: "#0B1F3F", fg: "#fff", service: "/battery-storage", serviceName: "Home batteries" },
  "EV charging": { icon: "ev", bg: "#DDE4EC", fg: "#0B1F3F", service: "/ev-charging", serviceName: "EV chargers" },
  "Grants & money": { icon: "pound", bg: "#F8EC62", fg: "#0B1F3F", service: "/contact", serviceName: "Ask what you could get" },
};
export const cat = (c: string) => CATEGORY[c] ?? { icon: "blog", bg: "#0032A1", fg: "#fff" };

export const readMins = (p: Post) => Math.max(2, Math.round((p.body ?? "").split(/\s+/).length / 220));

export const toc = (body?: string | null) =>
  (body ?? "")
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const t = l.slice(3).replace(/\*\*/g, "");
      return { id: t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), t };
    });

export const fmtDate = (d?: string | null) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");
