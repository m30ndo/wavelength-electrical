"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase";
import { money } from "@/lib/resources";

export function DocList({ kind }: { kind: "quote" | "invoice" }) {
  const router = useRouter();
  const table = kind === "quote" ? "quotes" : "invoices";
  const [rows, setRows] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    browserClient().from(table).select("*, customers(name)").order("created_at", { ascending: false }).then(({ data, error }) => { setRows(data ?? []); if (error) setMsg(error.message); });
  }, [table]);

  async function create() {
    const { data, error } = await browserClient().from(table).insert({}).select("id").single();
    if (error) return setMsg(error.message);
    router.push(`/hub/${table}/${data.id}`);
  }

  return (
    <>
      <div className="hub-head">
        <h1>{kind === "quote" ? "Quotes" : "Invoices"}</h1>
        <button className="btn btn-volt btn-sm" onClick={create}>+ New {kind}</button>
      </div>
      {msg && <p className="err">{msg}</p>}
      <table className="tbl">
        <thead><tr><th>Number</th><th>Customer</th><th>{kind === "quote" ? "Title" : "Type"}</th><th>Date</th><th className="num">Total</th><th>Status</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="click" onClick={() => router.push(`/hub/${table}/${r.id}`)}>
              <td><b>{r.number}</b></td>
              <td>{r.customers?.name ?? "—"}</td>
              <td>{kind === "quote" ? r.title : r.kind}</td>
              <td>{new Date(r.created_at).toLocaleDateString("en-GB")}</td>
              <td className="num">{money(r.total)}</td>
              <td><span className={`badge ${r.status}`}>{r.status}</span></td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={6} className="muted">Nothing here yet.</td></tr>}
        </tbody>
      </table>
    </>
  );
}
