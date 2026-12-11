import { Finder } from "@/components/Finder";
import { getSettings } from "@/lib/data";

export const metadata = { title: "Free Quote: Find the Right Energy Tech for Your Home", description: "Answer a few quick questions and get a suggested solar, battery, EV charger or heat pump plan for your Sussex home, then a free survey and itemised quote.", alternates: { canonical: "/find" } };

export default async function FindPage({ searchParams }: { searchParams: Promise<{ postcode?: string; tech?: string }> }) {
  const [sp, settings] = await Promise.all([searchParams, getSettings()]);
  return (
    <section className="band" style={{ minHeight: "70vh", paddingTop: 48 }}>
      <div className="wrap">
        <div style={{ textAlign: "center", marginBottom: 32, display: "grid", gap: 10, justifyItems: "center" }}>
          <span className="eyebrow">Free, two minutes, no obligation</span>
          <h1 style={{ fontSize: "clamp(34px,4.4vw,56px)" }}>Find the right energy tech for your home.</h1>
        </div>
        <Finder initialPostcode={sp.postcode} initialTech={sp.tech} settings={settings.finder} phone={settings.company.phone} />
      </div>
    </section>
  );
}
