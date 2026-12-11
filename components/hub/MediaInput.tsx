"use client";
import { useState } from "react";
import { browserClient } from "@/lib/supabase";

/** Upload a photo or video to the "media" bucket, or paste a link. */
export async function uploadFile(file: File, folder = "uploads") {
  const sb = browserClient();
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from("media").upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type });
  if (error) throw error;
  return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
}

export function MediaInput({ value, onChange, kind }: { value: string | null; onChange: (v: string | null) => void; kind: "image" | "video" }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const isVideoFile = value && /\.(mp4|mov|webm)(\?|$)/i.test(value);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div className="img-field">
        {value && (kind === "image" || !isVideoFile ? (kind === "image" ? <img src={value} alt="" /> : <span className="badge">Link set</span>) : <video src={value} muted />)}
        <label className="btn btn-line btn-sm" style={{ cursor: "pointer" }}>
          {busy ? "Uploading…" : value ? "Replace" : `Upload ${kind}`}
          <input
            type="file"
            accept={kind === "image" ? "image/*" : "video/*"}
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              setBusy(true);
              setErr("");
              try { onChange(await uploadFile(f, kind === "image" ? "images" : "videos")); } catch (x: any) { setErr(x.message ?? "Upload failed"); }
              setBusy(false);
            }}
          />
        </label>
        {value && <button type="button" className="btn btn-line btn-sm" onClick={() => onChange(null)}>Remove</button>}
      </div>
      <input value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} placeholder={kind === "video" ? "…or paste a YouTube / Instagram link" : "…or paste an image link"} style={{ font: "14px var(--text)", padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 8 }} />
      {kind === "image" && <small>Tip: photos are shown at up to about 1600px wide, so there's no need to upload huge files.</small>}
      {err && <span className="err">{err}</span>}
    </div>
  );
}
