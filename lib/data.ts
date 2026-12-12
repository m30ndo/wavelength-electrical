import { hasSupabase, serverClient } from "./supabase";
import seed from "./seed.json";

/* ---------- Types ---------- */
export type Faq = { q: string; a: string };
export type Service = {
  id?: string; slug: string; name: string; icon: string; tagline?: string; summary?: string;
  hero_title?: string; body?: string; benefits: string[]; faqs?: Faq[]; video_url?: string | null;
  image_url?: string | null; featured?: boolean; sort?: number; seo_title?: string | null; seo_description?: string | null;
};
export type Product = {
  id?: string; category: string; brand: string; model?: string; image_url?: string | null; logo_url?: string | null;
  for_you?: string; why_we_fit?: string; warranty?: string | null; sort?: number;
};
export type TeamMember = { id?: string; name: string; role?: string; bio?: string; photo_url?: string | null; qualifications?: string | null; sort?: number };
export type Project = { id?: string; title: string; town?: string; service_slug?: string; system?: string; summary?: string; photos: string[]; video_url?: string | null };
export type Post = { id?: string; slug: string; title: string; category: string; excerpt?: string; body?: string; cover_url?: string | null; video_url?: string | null; author?: string; published_at?: string | null; seo_description?: string | null };
export type Video = { id?: string; title: string; series: "explains" | "install" | "air" | "team"; url?: string | null; cover_url?: string | null; service_slug?: string | null; sort?: number };
export type Review = { id?: string; author: string; town?: string; rating: number; body: string; source?: string; reviewed_on?: string | null };
export type Town = { slug: string; name: string; intro?: string; body?: string | null; sort?: number };
export type FaqRow = { question: string; answer: string; topic: string; sort?: number };
export type Settings = typeof seed.settings;

/* ---------- Fallback (demo mode) ---------- */
const S = seed as unknown as {
  settings: Settings; services: Service[]; products: Product[]; team_members: TeamMember[];
  projects: Project[]; posts: Post[]; videos: Video[]; reviews: Review[]; towns: Town[]; faqs: FaqRow[];
};

async function query<T>(table: string, build: (q: any) => any, fallback: T): Promise<T> {
  if (!hasSupabase) return fallback;
  try {
    const sb = await serverClient();
    const { data, error } = await build(sb.from(table));
    if (error || data == null) return fallback;
    return data as T;
  } catch {
    return fallback;
  }
}

export async function getSettings(): Promise<Settings> {
  const rows = await query<{ key: string; value: unknown }[]>("settings", (q) => q.select("key,value"), []);
  const merged: Record<string, unknown> = { ...S.settings };
  rows.forEach((r) => (merged[r.key] = r.value));
  return merged as Settings;
}

export const getServices = () =>
  query<Service[]>("services", (q) => q.select("*").eq("published", true).order("sort"), S.services);

export async function getService(slug: string) {
  const list = await getServices();
  return list.find((s) => s.slug === slug) ?? null;
}

export const getProducts = () =>
  query<Product[]>("products", (q) => q.select("*").eq("published", true).order("sort"), S.products);

export const getTeam = () =>
  query<TeamMember[]>("team_members", (q) => q.select("*").eq("published", true).order("sort"), S.team_members);

export const getProjects = (service?: string) =>
  query<Project[]>(
    "projects",
    (q) => {
      let x = q.select("*").eq("published", true).order("created_at", { ascending: false });
      if (service) x = x.eq("service_slug", service);
      return x;
    },
    service ? S.projects.filter((p) => p.service_slug === service) : S.projects,
  );

export const getPosts = () =>
  query<Post[]>("posts", (q) => q.select("*").eq("status", "published").order("published_at", { ascending: false }), S.posts);

export async function getPost(slug: string) {
  const list = await getPosts();
  return list.find((p) => p.slug === slug) ?? null;
}

export const getVideos = (service?: string) =>
  query<Video[]>(
    "videos",
    (q) => {
      let x = q.select("*").eq("published", true).order("sort");
      if (service) x = x.eq("service_slug", service);
      return x;
    },
    service ? S.videos.filter((v) => v.service_slug === service) : S.videos,
  );

export const getReviews = () =>
  query<Review[]>("reviews", (q) => q.select("*").eq("published", true).order("reviewed_on", { ascending: false }), S.reviews);

export const getTowns = () =>
  query<Town[]>("towns", (q) => q.select("*").eq("published", true).order("sort"), S.towns);

export async function getTown(slug: string) {
  const list = await getTowns();
  return list.find((t) => t.slug === slug) ?? null;
}

export const getFaqs = (topic?: string) =>
  query<FaqRow[]>(
    "faqs",
    (q) => {
      let x = q.select("*").eq("published", true).order("sort");
      if (topic) x = x.eq("topic", topic);
      return x;
    },
    topic ? S.faqs.filter((f) => f.topic === topic) : S.faqs,
  );

export const SERIES: Record<Video["series"], { name: string; bg: string; tag: string; fg: string }> = {
  explains: { name: "Wavelength Explains", bg: "var(--royal)", tag: "var(--volt)", fg: "#fff" },
  install: { name: "Install Day", bg: "var(--volt)", tag: "var(--royal)", fg: "var(--navy)" },
  air: { name: "From the Air", bg: "var(--navy)", tag: "var(--volt)", fg: "#fff" },
  team: { name: "Behind the Scenes", bg: "var(--mist)", tag: "var(--royal)", fg: "var(--navy)" },
};

export const CATEGORY_LABELS: Record<string, string> = {
  solar_panel: "Solar panels",
  mounting: "Mounting",
  inverter: "Inverters",
  battery: "Batteries",
  ev_charger: "EV chargers",
  heat_pump: "Heat pumps",
};
