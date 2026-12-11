import Link from "next/link";
import { getProjects, getServices, getSettings, getTeam } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { EnergyRule } from "@/components/EnergyRule";
import { Icon } from "@/components/Icon";
import { CtaBand, Markdown } from "@/components/Blocks";
import { ReelPlayer } from "@/components/ReelPlayer";
import { Accreditations } from "@/components/Accreditations";
import { BatteryBuddy, BoltMascot, CHARACTER_FOR, ChargerBuddy, HeatPumpBuddy, SunPanel } from "@/components/Characters";

export const metadata = {
  title: "About Us: Sussex Solar & Electrical Engineers in Lancing",
  alternates: { canonical: "/about" },
  description: "Wavelength Electrical: a Lancing team of electricians and renewable energy engineers fitting solar, batteries, EV chargers and heat pumps across Sussex, with no subcontractors.",
};

type About = { title: string; lead: string; story: string; values: string[]; video_url?: string; vision?: string; mission?: string; process?: string; team?: string };

export default async function AboutPage() {
  const [settings, team, projects, services] = await Promise.all([getSettings(), getTeam(), getProjects(), getServices()]);
  const a = (settings as any).about as About;
  const c = settings.company as Record<string, string>;
  const pillars = [
    { icon: "wave", tone: "royal", title: "Our vision", text: a.vision ?? "Help more people switch to renewable energy and a more self-sufficient future." },
    { icon: "star", tone: "volt", title: "Our mission", text: a.mission ?? "A genuinely good service, with quality products at different price points." },
    { icon: "quote", tone: "navy", title: "Our process", text: a.process ?? "Every estimate has a detailed breakdown, and solar quotes show your projected savings." },
    { icon: "team", tone: "bright", title: "Our team", text: a.team ?? "Engineers with specialist skills, and never any subcontractors." },
  ];
  const realTeam = team.filter((m) => m.name && !m.name.trim().startsWith("["));
  const photo = projects.find((p) => p.photos?.[0])?.photos?.[0];

  return (
    <>
      <PageHero eyebrow="About Wavelength" title={a.title} lead={a.lead} icon="mascot" crumbs={[{ href: "/about", label: "About us" }]} chips={["Based in Lancing", "Our own engineers, never subcontractors", "MCS · NAPIT · fully insured"]} />

      {/* The family of characters, one for each thing we do */}
      <section className="about-cast" aria-hidden="true">
        <div className="wrap">
          <SunPanel size={170} /><BatteryBuddy size={130} /><BoltMascot size={150} /><ChargerBuddy size={130} /><HeatPumpBuddy size={160} />
        </div>
      </section>

      <section className="band">
        <div className="wrap pillars">
          {pillars.map((p) => (
            <article key={p.title} className={`pillar ${p.tone} rv tilt`}>
              <Icon name={p.icon} size={60} variant={p.tone === "volt" ? "navy" : "volt"} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band soft">
        <div className="wrap about-story">
          <div className="rv">
            <span className="eyebrow">Who we are</span>
            <h2 style={{ margin: "12px 0 10px" }}>Electricians first, renewables specialists by choice</h2>
            <Markdown text={a.story} />
          </div>
          <aside className="about-side">
            {a.video_url ? (
              <ReelPlayer url={a.video_url} title="Meet Wavelength">
                <span className="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#0B1F3F" /></svg></span>
              </ReelPlayer>
            ) : photo ? (
              <img src={photo} alt="A recent Wavelength installation" className="about-photo" />
            ) : null}
            <div className="scard values">
              <h3>What we stand for</h3>
              <ul>
                {a.values.map((v, i) => (
                  <li key={v}><Icon name={["team", "shield", "star", "home", "phone"][i % 5]} size={40} variant={i === 0 ? "volt" : "dark"} /><span>{v}</span></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head rv"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">How we work</span><h2>One team, from first visit to years later</h2></div></div>
          <EnergyRule className="steps-rule" />
          <ol className="next-steps">
            {[
              ["Free survey", "An engineer visits, checks your roof, fuse board and the best spots for kit."],
              ["Detailed estimate", "Every part listed. Solar quotes show projected yearly and lifetime savings."],
              ["Installed by us", "Fitted by our own team, with tidy cabling and dust sheets down."],
              ["Aftercare", "Questions go straight to the people who did the work."],
            ].map(([t, d], i) => <li key={t} className="rv"><span className="num">{i + 1}</span><b>{t}</b><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band flow-band">
        <div className="wrap">
          <div className="section-head rv"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">What we do</span><h2>Everything for the electric home</h2></div><Link href="/find" className="btn btn-volt">Find my energy tech</Link></div>
          <div className="pair-grid dark">
            {services.map((o) => {
              const A = CHARACTER_FOR[o.icon] ?? SunPanel;
              return <Link key={o.slug} href={`/${o.slug}`} className="pair tilt"><A size={120} /><b>{o.name}</b><span>{o.tagline}</span></Link>;
            })}
          </div>
        </div>
      </section>

      <section className="band soft">
        <div className="wrap">
          <div className="section-head rv"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Accredited and insured</span><h2>What our badges actually mean</h2></div></div>
          <Accreditations list={settings.accreditations as string[]} />
        </div>
      </section>

      {realTeam.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="section-head rv">
              <div style={{ display: "grid", gap: 12 }}><span className="eyebrow">The team</span><h2>Who'll turn up at your door</h2></div>
              <Link href="/team" className="btn btn-line btn-sm">Meet everyone →</Link>
            </div>
            <div className="grid g4">
              {realTeam.slice(0, 4).map((m, i) => (
                <div key={m.id ?? i} className="team-card rv">
                  <div className="ph" style={{ width: 130, height: 130 }}>{m.photo_url ? <img src={m.photo_url} alt={m.name} /> : <Icon name="team" size={60} variant="bare" />}</div>
                  <h3 style={{ fontSize: 18 }}>{m.name}</h3>
                  <span className="eyebrow">{m.role}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band soft">
        <div className="wrap">
          <div className="company-card rv">
            <div>
              <span className="eyebrow">Company details</span>
              <h2 style={{ marginTop: 10 }}>{c.legal ?? c.name}</h2>
            </div>
            <ul>
              <li><Icon name="pin" size={44} variant="volt" /><span><b>Address</b>{c.address}</span></li>
              <li><Icon name="phone" size={44} variant="volt" /><span><b>Phone</b><a href={`tel:${(c.phone ?? "").replace(/\s/g, "")}`}>{c.phone}</a></span></li>
              {c.email && <li><Icon name="mail" size={44} variant="volt" /><span><b>Email</b><a href={`mailto:${c.email}`}>{c.email}</a></span></li>}
              <li><Icon name="invoice" size={44} variant="volt" /><span><b>Registered</b>{c.company_number ? `Company no. ${c.company_number} · ` : ""}VAT {c.vat}</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Get to know us: book a free survey" />
    </>
  );
}
