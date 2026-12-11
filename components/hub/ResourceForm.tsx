"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { browserClient } from "@/lib/supabase";
import type { Field, Resource } from "@/lib/resources";
import { MediaInput, uploadFile } from "./MediaInput";

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function FieldInput({ f, v, set }: { f: Field; v: any; set: (x: any) => void }) {
  switch (f.type) {
    case "textarea":
      return <textarea value={v ?? ""} onChange={(e) => set(e.target.value)} />;
    case "markdown":
      return <textarea value={v ?? ""} onChange={(e) => set(e.target.value)} style={{ minHeight: 260, fontFamily: "ui-monospace, monospace", fontSize: 14 }} />;
    case "number":
      return <input type="number" step="any" value={v ?? ""} onChange={(e) => set(e.target.value === "" ? null : Number(e.target.value))} />;
    case "date":
      return <input type="date" value={v ?? ""} onChange={(e) => set(e.target.value || null)} />;
    case "boolean":
      return null;
    case "select":
      return (
        <select value={v ?? ""} onChange={(e) => set(e.target.value || null)}>
          {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    case "image":
      return <MediaInput kind="image" value={v} onChange={set} />;
    case "video":
      return <MediaInput kind="video" value={v} onChange={set} />;
    case "lines":
      return <textarea value={(v ?? []).join("\n")} onChange={(e) => set(e.target.value.split("\n").map((s) => s.trimEnd()).filter((s, i, a) => s || i < a.length - 1))} />;
    case "photos":
      return (
        <div style={{ display: "grid", gap: 10 }}>
          <div className="img-field">
            {(v ?? []).map((u: string, i: number) => (
              <div key={u + i} style={{ display: "grid", gap: 4 }}>
                <img src={u} alt="" />
                <button type="button" className="btn btn-line btn-sm" onClick={() => set((v ?? []).filter((_: string, n: number) => n !== i))}>Remove</button>
              </div>
            ))}
          </div>
          <label className="btn btn-line btn-sm" style={{ cursor: "pointer", justifySelf: "start" }}>
            + Add photos
            <input type="file" accept="image/*" multiple hidden onChange={async (e) => {
              const files = Array.from(e.target.files ?? []);
              const urls: string[] = [];
              for (const file of files) urls.push(await uploadFile(file, "projects"));
              set([...(v ?? []), ...urls]);
            }} />
          </label>
        </div>
      );
    case "faqs":
      return (
        <div style={{ display: "grid", gap: 10 }}>
          {(v ?? []).map((q: { q: string; a: string }, i: number) => (
            <div key={i} className="panel" style={{ display: "grid", gap: 8, padding: 12 }}>
              <input placeholder="Question" value={q.q} onChange={(e) => set((v ?? []).map((x: any, n: number) => (n === i ? { ...x, q: e.target.value } : x)))} />
              <textarea placeholder="Answer" value={q.a} onChange={(e) => set((v ?? []).map((x: any, n: number) => (n === i ? { ...x, a: e.target.value } : x)))} style={{ minHeight: 70 }} />
              <button type="button" className="btn btn-line btn-sm" style={{ justifySelf: "start" }} onClick={() => set((v ?? []).filter((_: any, n: number) => n !== i))}>Remove</button>
            </div>
          ))}
          <button type="button" className="btn btn-line btn-sm" style={{ justifySelf: "start" }} onClick={() => set([...(v ?? []), { q: "", a: "" }])}>+ Add FAQ</button>
        </div>
      );
    default:
      return <input value={v ?? ""} onChange={(e) => set(f.type === "slug" ? slugify(e.target.value) : e.target.value)} />;
  }
}

export function ResourceForm({ r, id }: { r: Resource; id: string }) {
  const router = useRouter();
  const pk = r.pk ?? "id";
  const isNew = id === "new";
  const [row, setRow] = useState<any>(isNew ? { ...(r.defaults ?? {}) } : null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isNew) browserClient().from(r.table).select("*").eq(pk, id).single().then(({ data, error }) => { setRow(data); if (error) setMsg(error.message); });
  }, [id, isNew, pk, r.table]);

  if (!row) return <p>{msg || "Loading…"}</p>;
  const set = (name: string) => (val: any) => {
    const next = { ...row, [name]: val };
    if (isNew && (name === "name" || name === "title") && r.fields.some((f) => f.name === "slug") && !row._slugTouched) next.slug = slugify(val ?? "");
    if (name === "slug") next._slugTouched = true;
    setRow(next);
  };

  async function save() {
    const missing = r.fields.filter((f) => f.required && (row[f.name] == null || row[f.name] === ""));
    if (missing.length) return setMsg(`Please fill in: ${missing.map((m) => m.label).join(", ")}`);
    setBusy(true);
    const payload: any = {};
    r.fields.forEach((f) => (payload[f.name] = row[f.name] ?? (f.type === "boolean" ? false : null)));
    if (r.table === "posts" && payload.status === "published" && !row.published_at) payload.published_at = new Date().toISOString();
    if (["services", "products", "posts"].includes(r.table)) payload.updated_at = new Date().toISOString();
    const sb = browserClient();
    const res = isNew ? await sb.from(r.table).insert(payload).select(pk).single() : await sb.from(r.table).update(payload).eq(pk, id).select(pk).single();
    setBusy(false);
    if (res.error) return setMsg(res.error.message);
    setMsg("Saved. Changes show on the website within a minute.");
    if (isNew) router.replace(`/hub/content/${r.key}/${(res.data as any)[pk]}`);
  }

  async function remove() {
    if (!confirm(`Delete this ${r.singular}? This can't be undone.`)) return;
    const { error } = await browserClient().from(r.table).delete().eq(pk, id);
    if (error) return setMsg(error.message);
    router.replace(`/hub/content/${r.key}`);
  }

  return (
    <>
      <div className="hub-head">
        <div><Link href={`/hub/content/${r.key}`}>← {r.label}</Link><h1 style={{ marginTop: 6 }}>{isNew ? `New ${r.singular}` : row[r.title] || r.singular}</h1></div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          {msg && <span className={msg.startsWith("Saved") ? "muted" : "err"}>{msg}</span>}
          {!isNew && <button className="btn btn-line btn-sm" onClick={remove}>Delete</button>}
          <button className="btn btn-royal btn-sm" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save"}</button>
        </div>
      </div>
      <div className="panel form-grid">
        {r.fields.map((f) =>
          f.type === "boolean" ? (
            <label key={f.name} className="toggle"><input type="checkbox" checked={Boolean(row[f.name])} onChange={(e) => set(f.name)(e.target.checked)} /> {f.label}</label>
          ) : (
            <label key={f.name} className={`field ${f.wide ? "wide" : ""}`} onClick={(e) => ["image", "video", "photos", "faqs"].includes(f.type) && e.preventDefault()}>
              {f.label}{f.required ? " *" : ""}
              <FieldInput f={f} v={row[f.name]} set={set(f.name)} />
              {f.help && <small>{f.help}</small>}
            </label>
          ),
        )}
      </div>
    </>
  );
}
