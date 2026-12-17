import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getServices, getSettings, getTowns } from "@/lib/data";
import { QuoteSection } from "@/components/QuoteSection";
import { MotionRoot } from "@/components/motion/Reveal";
import { FloatDock, ScrollProgress } from "@/components/x/Chrome";
import { Doors, DOORS_BOOT } from "@/components/motion/Doors";
import { JsonLd, businessLd } from "@/lib/seo";

export const revalidate = 60;

const NAV_LABELS: Record<string, string> = { "solar-panels": "Solar", "battery-storage": "Batteries", "ev-charging": "EV chargers", "heat-pumps": "Heat pumps", electrical: "Electrical" };
const NAV_ORDER = ["solar-panels", "battery-storage", "ev-charging", "electrical"];

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services, towns] = await Promise.all([getSettings(), getServices(), getTowns()]);
  const nav = [
    ...NAV_ORDER.map((slug) => services.find((s) => s.slug === slug)).filter(Boolean).map((s) => ({ href: `/${s!.slug}`, label: NAV_LABELS[s!.slug] ?? s!.name, icon: s!.icon })),
    { href: "/about", label: "About", icon: "home" },
    { href: "/team", label: "Team", icon: "team" },
    { href: "/insights", label: "Insights", icon: "blog" },
  ];
  const b = settings.brand as Record<string, string>;
  const hex = (v: string | undefined, d: string) => (v && /^#[0-9a-f]{3,8}$/i.test(v) ? v : d);
  const vars = `:root{--navy:${hex(b.navy, "#0b1f3f")};--royal:${hex(b.royal, "#0032a1")};--bright:${hex(b.bright, "#2b7de1")};--volt:${hex(b.volt, "#f8ec62")};--mist:${hex(b.mist, "#dde4ec")};--ink:${hex(b.navy, "#0b1f3f")}}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: vars }} />
      <script dangerouslySetInnerHTML={{ __html: DOORS_BOOT }} />
      <Doors />
      <a href="#main" className="sr-only">Skip to content</a>
      <Header phone={settings.company.phone} rating={settings.google_rating} nav={nav} />
      <ScrollProgress />
      <main id="main"><MotionRoot>{children}</MotionRoot></main>
      <QuoteSection phone={settings.company.phone} rating={settings.google_rating} />
      <FloatDock phone={settings.company.phone} links={nav.slice(0, 4).map(({ href, label }) => ({ href, label }))} />
      <Footer settings={settings} services={services} towns={towns} />
      <JsonLd data={businessLd(settings, services, towns)} />
    </>
  );
}
