"use client";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { browserClient } from "@/lib/supabase";
import { STATUS_LABELS } from "@/lib/resources";

export default function Enquiry({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [e, setE] = useState<any>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    browserClient().from("enquiries").select("*").eq("id", id).single().then(({ data }) => setE(data));
  }, [id]);

  async function save(patch: Record<string, unknown>) {
    const { error } = await browserClient().from("enquiries").update(patch).eq("id", id);
    setMsg(error ? error.message : "Saved");
    setE({ ...e, ...patch });
  }

  async function makeQuote() {
    const sb = browserClient();
    let customer = e.customer_id;
    if (!customer) {
      const { data, error } = await sb.from("customers").insert({ name: e.name ?? "Customer", email: e.email, phone: e.phone, postcode: e.postcode }).select("id").single();
      if (error) return setMsg(error.message);
      customer = data.id;
    }
    const title = (e.recommendation?.items ?? []).join(" + ") || (e.interests ?? []).join(", ");
    const { data: q, error } = await sb.from("quotes").insert({ customer_id: customer, enquiry_id: id, title }).select("id").single();
    if (error) return setMsg(error.message);
    await sb.from("enquiries").update({ customer_id: customer, status: "quoted" }).eq("id", id);
    router.push(`/hub/quotes/${q.id}`);
  }

  if (!e) return <p>Loading…</p>;
  const rows: [string, unknown][] = [
    ["Postcode", e.postcode], ["Interested in", (e.interests ?? []).join(", ")], ["Property", e.property_type], ["Bedrooms", e.bedrooms],
    ["Ownership", e.ownership], ["Roof faces", e.roof_direction], ["Shade", e.roof_shading], ["Monthly bill", e.monthly_bill],
    ["Already has solar", e.has_solar == null ? "" : e.has_solar ? "Yes" : "No"], ["EV", e.ev_owner == null ? "" : e.ev_owner ? "Yes" : "No"],
    ["Timeframe", e.timeframe], ["Source", e.source], ["Message", e.message],
  ];
  return (
    <>
      <div className="hub-head">
        <div><Link href="/hub/enquiries">← Enquiries</Link><h1 style={{ marginTop: 6 }}>{e.name ?? "Enquiry"}</h1></div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          {msg && <span className="muted">{msg}</span>}
          <select value={e.status} onChange={(ev) => save({ status: ev.target.value })} style={{ padding: "10px 14px", border: "2px solid var(--line)", borderRadius: 12, fontWeight: 700 }}>
            {Object.entries(STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="btn btn-volt btn-sm" onClick={makeQuote}>Create quote →</button>
        </div>
      </div>
      <div className="form-grid">
        <div className="panel" style={{ display: "grid", gap: 10 }}>
          <h3>Contact</h3>
          <p>{e.phone && <a href={`tel:${e.phone}`}>{e.phone}</a>}<br />{e.email && <a href={`mailto:${e.email}`}>{e.email}</a>}</p>
          <p className="muted">Received {new Date(e.created_at).toLocaleString("en-GB")}</p>
          {e.recommendation && (
            <div className="notice"><b>Finder suggested:</b> {(e.recommendation.items ?? []).join("; ")}</div>
          )}
          <label className="field">Internal notes
            <textarea defaultValue={e.internal_notes ?? ""} onBlur={(ev) => save({ internal_notes: ev.target.value })} />
          </label>
        </div>
        <div className="panel">
          <table className="tbl" style={{ border: 0 }}><tbody>{rows.filter(([, v]) => v !== null && v !== "" && v !== undefined).map(([k, v]) => <tr key={k}><td className="muted">{k}</td><td><b>{String(v)}</b></td></tr>)}</tbody></table>
        </div>
      </div>
    </>
  );
}
