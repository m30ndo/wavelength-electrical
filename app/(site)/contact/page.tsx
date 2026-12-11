import Link from "next/link";
import { getSettings } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";

export const metadata = { title: "Contact us", description: "Call, visit or start a free quote with Wavelength Electrical in Lancing." };

export default async function Contact() {
  const s = await getSettings();
  const c = s.company;
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to an engineer, not a call centre" lead={`Covering ${c.areas}.`} icon="ev" />
      <section className="band">
        <div className="wrap grid g3">
          <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="tech"><Icon name="phone" size={60} /><h3>Call us</h3><p style={{ font: "900 22px var(--head)", color: "var(--navy)" }}>{c.phone}</p></a>
          <Link href="/find" className="tech feature"><Icon name="quote" size={60} variant="volt" /><h3>Free quote</h3><p>Two minutes with our energy finder.</p><span className="go">Start →</span></Link>
          <div className="tech"><Icon name="pin" size={60} /><h3>Visit</h3><p>{c.address}</p></div>
        </div>
        {c.email && <p className="wrap muted" style={{ marginTop: 24 }}>Email: <a href={`mailto:${c.email}`}>{c.email}</a></p>}
      </section>
    </>
  );
}
