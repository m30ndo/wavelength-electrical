import { getTeam } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { CtaBand } from "@/components/Blocks";

export const metadata = { title: "Meet the Team: In-House Solar & Electrical Engineers", description: "Meet the in-house engineers and electricians who survey, install and look after every Wavelength Electrical system across Sussex. No subcontractors, ever.", alternates: { canonical: "/team" } };

export default async function TeamPage() {
  const team = await getTeam();
  return (
    <>
      <PageHero eyebrow="The team" title="The people who'll turn up at your door" lead="Every survey and every install is done by our own team. No subcontractors, ever." icon="mascot" crumbs={[{ href: "/team", label: "Team" }]} chips={["In-house engineers", "MCS · RECC · NAPIT", "Fully insured"]} />
      <section className="band">
        <div className="wrap grid g4" style={{ gap: 36 }}>
          {team.map((m, i) => (
            <article key={m.id ?? i} className="team-card">
              <div className="ph">{m.photo_url ? <img src={m.photo_url} alt={m.name} /> : <Icon name="team" size={80} variant="bare" />}</div>
              <h3>{m.name}</h3>
              <span className="eyebrow">{m.role}</span>
              <p className="muted" style={{ fontSize: 15 }}>{m.bio}</p>
              {m.qualifications && <span className="pill">{m.qualifications}</span>}
            </article>
          ))}
        </div>
      </section>
      <section className="band soft">
        <div className="wrap grid g3">
          {[
            ["shield", "Qualified and accredited", "MCS, RECC and NAPIT, and fully insured."],
            ["home", "Respect for your home", "Dust sheets down, tidy cabling, everything explained at handover."],
            ["phone", "Easy to reach", "Questions after the install go straight to the people who fitted it."],
          ].map(([i, t, d]) => (
            <div key={t} className="card" style={{ display: "flex", gap: 14 }}>
              <Icon name={i} size={52} />
              <div><h3 style={{ fontSize: 18 }}>{t}</h3><p className="muted" style={{ fontSize: 15 }}>{d}</p></div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Meet us in person: book a free survey" />
    </>
  );
}
