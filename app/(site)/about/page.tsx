import Link from "next/link";
import { getProjects, getSettings, getTeam } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { CtaBand, Markdown } from "@/components/Blocks";
import { ReelPlayer } from "@/components/ReelPlayer";

export const metadata = { title: "About us", description: "The story behind Wavelength Electrical, a Lancing solar and electrical team." };

export default async function About() {
  const [settings, team, projects] = await Promise.all([getSettings(), getTeam(), getProjects()]);
  const a = (settings as any).about as { title: string; lead: string; story: string; values: string[]; video_url?: string };
  return (
    <>
      <PageHero eyebrow="About Wavelength" title={a.title} lead={a.lead} icon="solar" />
      <section className="band">
        <div className="wrap grid g2" style={{ gap: 56, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 16 }}>
            <span className="eyebrow">Our story</span>
            <Markdown text={a.story} />
          </div>
          <div style={{ display: "grid", gap: 18 }}>
            {a.video_url ? (
              <ReelPlayer url={a.video_url} title="Meet the founder">
                <span className="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#0B1F3F" /></svg></span>
              </ReelPlayer>
            ) : (
              projects[0]?.photos?.[0] && <img src={projects[0].photos[0]} alt="A Wavelength installation" style={{ borderRadius: 24, aspectRatio: "4/3", objectFit: "cover", width: "100%" }} />
            )}
            <div className="card soft">
              <h3 style={{ marginBottom: 12 }}>What we stand for</h3>
              <ul className="list-check">{a.values.map((v) => <li key={v}>{v}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <div className="section-head">
            <div style={{ display: "grid", gap: 12 }}><span className="eyebrow">The team</span><h2>Who'll turn up at your door</h2></div>
            <Link href="/team" className="btn btn-line btn-sm">Meet everyone →</Link>
          </div>
          <div className="grid g4">
            {team.slice(0, 4).map((m, i) => (
              <div key={m.id ?? i} className="team-card">
                <div className="ph" style={{ width: 120, height: 120 }}>{m.photo_url ? <img src={m.photo_url} alt={m.name} /> : <Icon name="team" size={60} variant="bare" />}</div>
                <h3 style={{ fontSize: 18 }}>{m.name}</h3>
                <span className="eyebrow">{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid g4">
          {(settings.accreditations as string[]).map((x) => (
            <div key={x} className="stat"><Icon name="shield" size={52} /><div><b>{x}</b></div></div>
          ))}
        </div>
      </section>
      <CtaBand title="Get to know us: book a free survey" />
    </>
  );
}
