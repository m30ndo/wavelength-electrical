import { getProjects, getVideos } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { CtaBand, ProjectCard, ReelCard } from "@/components/Blocks";

export const metadata = { title: "Recent work", description: "Solar, battery and EV charger installs recently completed by our in-house team across Sussex." };

export default async function RecentWork() {
  const [projects, videos] = await Promise.all([getProjects(), getVideos()]);
  return (
    <>
      <PageHero eyebrow="Recent work" title="Fresh off the scaffold" lead="A live feed of the latest systems fitted by our own team, posted straight from site." icon="solar" crumbs={[{ href: "/recent-work", label: "Recent work" }]} />
      <section className="band">
        <div className="wrap grid g3">{projects.map((p, i) => <ProjectCard key={p.id ?? i} p={p} />)}</div>
      </section>
      {videos.length > 0 && (
        <section className="band soft">
          <div className="wrap">
            <div className="section-head"><div style={{ display: "grid", gap: 12 }}><span className="eyebrow">Watch us work</span><h2>Installs on video</h2></div></div>
            <div className="grid g4">{videos.map((v, i) => <ReelCard key={v.id ?? i} v={v} idx={i} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
