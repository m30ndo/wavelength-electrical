import Link from "next/link";
import { getSettings, getTowns } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { EnergyRule } from "@/components/EnergyRule";
import { Icon } from "@/components/Icon";
import { CtaBand, Faqs } from "@/components/Blocks";

export const metadata = { title: "Contact Us: Free Solar & EV Charger Surveys", description: "Call 01903 366473, visit us in Lancing or start a free quote. Solar panels, batteries, EV chargers, heat pumps and electrical work across Sussex.", alternates: { canonical: "/contact" } };

export default async function Contact() {
  const [s, towns] = await Promise.all([getSettings(), getTowns()]);
  const c = s.company;
  const tel = `tel:${c.phone.replace(/\s/g, "")}`;
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to an engineer, not a call centre" lead={`Based in Lancing, covering ${c.areas}.`} icon="ev" crumbs={[{ href: "/contact", label: "Contact" }]} chips={["Free surveys", "Itemised quotes", "No pressure"]} />
      <section className="band">
        <div className="wrap contact-grid">
          <a href={tel} className="ccard rv"><Icon name="phone" size={64} variant="volt" /><h3>Call us</h3><p className="big">{c.phone}</p><span className="muted">Speak to the team directly.</span></a>
          <Link href="/find" className="ccard feature rv"><Icon name="quote" size={64} variant="volt" /><h3>Get a free quote</h3><p>Two minutes with our energy finder. Your enquiry goes straight to the team.</p><span className="go">Start now →</span></Link>
          <div className="ccard rv"><Icon name="pin" size={64} variant="volt" /><h3>Visit us</h3><p>{c.address}</p>{c.email && <a href={`mailto:${c.email}`} className="muted">{c.email}</a>}</div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <div className="section-head rv"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">What happens next</span><h2>From hello to switch-on</h2></div></div>
          <EnergyRule className="steps-rule" />
          <ol className="next-steps">
            {[
              ["We call you back", "To understand what you're after and book a survey at a time that suits you."],
              ["Free survey", "An engineer visits, checks the roof, fuse board and the best spots for kit."],
              ["Itemised quote", "Every part listed, with projected savings and any grant already deducted."],
              ["Installation", "Fitted by our own team, with certificates and paperwork handled."],
            ].map(([t, d], i) => <li key={t} className="rv"><span className="num">{i + 1}</span><b>{t}</b><p>{d}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid g2" style={{ gap: 48 }}>
          <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
            <span className="eyebrow">Where we work</span>
            <h2>Across Sussex, from our base in Lancing</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {towns.map((t) => <Link key={t.slug} className="btn btn-line btn-sm" href={`/areas/${t.slug}`}>{t.name}</Link>)}
            </div>
          </div>
          <Faqs items={[
            { q: "Is the survey really free?", a: "Yes. There's no charge and no obligation. You get an itemised quote afterwards and decide in your own time." },
            { q: "How soon can you come out?", a: "Call us or send an enquiry and we'll give you the next available survey slots." },
            { q: "Do you use subcontractors?", a: "No. Every survey and every install is done by our own team." },
            { q: "Can you help with grants?", a: "Yes. We'll tell you what applies to your home, such as 0% VAT on installed solar, batteries and heat pumps until 31 March 2027, and the heat pump grant." },
          ]} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
