"use client";
import { useEffect, useState } from "react";
import { MediaInput } from "./MediaInput";
import { browserClient } from "@/lib/supabase";

export type Section = { key: string; title: string; help?: string; labels?: Record<string, string>; long?: string[]; colors?: boolean; defaults?: Record<string, any> };

const human = (k: string) => k.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function ValueInput({ v, set, long, color, media }: { v: any; set: (x: any) => void; long?: boolean; color?: boolean; media?: "image" | "video" }) {
  if (media) return <MediaInput value={v || null} onChange={(x) => set(x ?? "")} kind={media} />;
  if (typeof v === "boolean") return <input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} style={{ width: 22, height: 22 }} />;
  if (typeof v === "number") return <input type="number" step="any" value={v} onChange={(e) => set(Number(e.target.value))} />;
  if (Array.isArray(v) && v.every((x) => typeof x === "string")) return <textarea value={v.join("\n")} onChange={(e) => set(e.target.value.split("\n"))} placeholder="One per line" />;
  if (typeof v === "object" && v !== null) return <textarea value={JSON.stringify(v, null, 2)} onChange={(e) => { try { set(JSON.parse(e.target.value)); } catch { /* keep typing */ } }} style={{ fontFamily: "ui-monospace, monospace", fontSize: 13, minHeight: 120 }} />;
  if (color) return <div style={{ display: "flex", gap: 8 }}><input type="color" value={v ?? "#000000"} onChange={(e) => set(e.target.value)} style={{ width: 60, padding: 2 }} /><input value={v ?? ""} onChange={(e) => set(e.target.value)} /></div>;
  return long ? <textarea value={v ?? ""} onChange={(e) => set(e.target.value)} /> : <input value={v ?? ""} onChange={(e) => set(e.target.value)} />;
}

export function SettingsEditor({ sections, title }: { sections: Section[]; title: string }) {
  const [vals, setVals] = useState<Record<string, any>>({});
  const [msg, setMsg] = useState("");
  useEffect(() => {
    browserClient().from("settings").select("key,value").in("key", sections.map((s) => s.key)).then(({ data }) => {
      const o: Record<string, any> = {};
      (data ?? []).forEach((r: any) => (o[r.key] = r.value));
      sections.forEach((s) => { o[s.key] ??= {}; if (s.defaults && typeof o[s.key] === "object" && !Array.isArray(o[s.key])) o[s.key] = { ...s.defaults, ...o[s.key] }; });
      setVals(o);
    });
  }, [sections]);

  async function save() {
    const rows = sections.map((s) => ({ key: s.key, value: vals[s.key], updated_at: new Date().toISOString() }));
    const { error } = await browserClient().from("settings").upsert(rows);
    setMsg(error ? error.message : "Saved. The website updates within a minute.");
  }

  return (
    <>
      <div className="hub-head">
        <h1>{title}</h1>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>{msg && <span className="muted">{msg}</span>}<button className="btn btn-royal btn-sm" onClick={save}>Save all</button></div>
      </div>
      <div style={{ display: "grid", gap: 18 }}>
        {sections.map((s) => {
          const obj = vals[s.key];
          if (obj === undefined) return null;
          const isList = Array.isArray(obj);
          return (
            <section key={s.key} className="panel" style={{ display: "grid", gap: 14 }}>
              <div><h3>{s.title}</h3>{s.help && <p className="muted" style={{ fontSize: 14 }}>{s.help}</p>}</div>
              {isList || typeof obj !== "object" ? (
                <label className="field"><ValueInput v={obj} set={(x) => setVals({ ...vals, [s.key]: x })} /></label>
              ) : (
                <div className="form-grid">
                  {Object.keys(obj).map((k) => (
                    <label key={k} className={`field ${s.long?.includes(k) ? "wide" : ""}`}>
                      {s.labels?.[k] ?? human(k)}
                      <ValueInput v={obj[k]} long={s.long?.includes(k)} color={s.colors} media={k.endsWith("_video") ? "video" : k.endsWith("_image") ? "image" : undefined} set={(x) => setVals({ ...vals, [s.key]: { ...obj, [k]: x } })} />
                    </label>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
