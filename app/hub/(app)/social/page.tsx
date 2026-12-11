"use client";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase";
import { SettingsEditor } from "@/components/hub/SettingsEditor";
import { Icon } from "@/components/Icon";

/** Social links (used in the site footer and homepage) plus a caption helper for posting finished jobs. */
export default function Social() {
  const [projects, setProjects] = useState<any[]>([]);
  const [pick, setPick] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    browserClient().from("projects").select("id,title,town,system,summary,photos").order("created_at", { ascending: false }).limit(30).then(({ data }) => setProjects(data ?? []));
  }, []);
  const p = projects.find((x) => x.id === pick);
  const tag = (s?: string) => (s ? "#" + s.replace(/[^A-Za-z]/g, "") : "");
  const caption = p
    ? `${p.title} in ${p.town ?? "Sussex"}.\n\n${p.summary ?? ""}\n\n${p.system ?? ""}, fitted by our own engineers.\n\nFree survey: link in bio or call 01903 366473.\n\n#SussexSolar ${tag(p.town)}Solar #SolarPanels #HomeBattery`
    : "";

  return (
    <>
      <SettingsEditor
        title="Social channels"
        sections={[{ key: "social", title: "Your social links", help: "Shown in the website footer and on the homepage. Leave blank to hide a channel.", labels: { google: "Google Business Profile link" } }]}
      />
      <section className="panel" style={{ marginTop: 18, display: "grid", gap: 14 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Icon name="social" size={44} /><div><h3>Post a finished job</h3><p className="muted" style={{ fontSize: 14 }}>Pick a recent project and get a ready-to-paste caption in the house style.</p></div></div>
        <select value={pick} onChange={(e) => { setPick(e.target.value); setCopied(false); }} style={{ padding: "10px 14px", border: "2px solid var(--line)", borderRadius: 12 }}>
          <option value="">Choose a project</option>
          {projects.map((x) => <option key={x.id} value={x.id}>{x.title} · {x.town}</option>)}
        </select>
        {p && (
          <div className="form-grid">
            <textarea readOnly value={caption} style={{ minHeight: 220, font: "14px var(--text)", padding: 12, border: "2px solid var(--line)", borderRadius: 12 }} />
            <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
              {p.photos?.[0] && <img src={p.photos[0]} alt="" style={{ borderRadius: 12, aspectRatio: "4/5", objectFit: "cover", width: 200 }} />}
              <button className="btn btn-royal btn-sm" onClick={() => { navigator.clipboard.writeText(caption); setCopied(true); }}>{copied ? "Copied" : "Copy caption"}</button>
              <a className="btn btn-line btn-sm" href="https://business.facebook.com/latest/composer" target="_blank" rel="noreferrer">Open Meta Business Suite</a>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
