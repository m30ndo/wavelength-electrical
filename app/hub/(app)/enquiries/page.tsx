"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase";
import { STATUS_LABELS } from "@/lib/resources";

type Enq = { id: string; created_at: string; name: string | null; postcode: string | null; interests: string[]; phone: string | null; email: string | null; status: string; bedrooms: number | null; timeframe: string | null };

export default function Enquiries() {
  const router = useRouter();
  const [rows, setRows] = useState<Enq[]>([]);
  const [filter, setFilter] = useState("");
  const [q, setQ] = useState("");
  useEffect(() => {
    browserClient().from("enquiries").select("id,created_at,name,postcode,interests,phone,email,status,bedrooms,timeframe").order("created_at", { ascending: false }).then(({ data }) => setRows((data as Enq[]) ?? []));
  }, []);
  const shown = rows.filter((r) => (!filter || r.status === filter) && (!q || `${r.name} ${r.postcode} ${r.email} ${r.phone}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <div className="hub-head">
        <h1>Enquiries</h1>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input placeholder="Search name, postcode…" value={q} onChange={(e) => setQ(e.target.value)} className="field" style={{ padding: "10px 14px", border: "2px solid var(--line)", borderRadius: 12 }} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: "10px 14px", border: "2px solid var(--line)", borderRadius: 12 }}>
            <option value="">All statuses</option>
            {Object.entries(STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>
      <table className="tbl">
        <thead><tr><th>Date</th><th>Name</th><th>Postcode</th><th>Interested in</th><th>Home</th><th>When</th><th>Status</th></tr></thead>
        <tbody>
          {shown.map((r) => (
            <tr key={r.id} className="click" onClick={() => router.push(`/hub/enquiries/${r.id}`)}>
              <td>{new Date(r.created_at).toLocaleDateString("en-GB")}</td>
              <td><b>{r.name ?? "No name"}</b><br /><span className="muted" style={{ fontSize: 13 }}>{r.phone ?? r.email}</span></td>
              <td>{r.postcode}</td>
              <td>{r.interests.join(", ")}</td>
              <td>{r.bedrooms ? `${r.bedrooms} bed` : ""}</td>
              <td>{r.timeframe}</td>
              <td><span className={`badge ${r.status}`}>{STATUS_LABELS[r.status]}</span></td>
            </tr>
          ))}
          {shown.length === 0 && <tr><td colSpan={7} className="muted">No enquiries yet.</td></tr>}
        </tbody>
      </table>
    </>
  );
}
