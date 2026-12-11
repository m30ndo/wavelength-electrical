"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { browserClient } from "@/lib/supabase";
import { money, type Resource } from "@/lib/resources";

export function ResourceList({ r }: { r: Resource }) {
  const router = useRouter();
  const [rows, setRows] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const pk = r.pk ?? "id";
  useEffect(() => {
    browserClient().from(r.table).select("*").order(r.order.column, { ascending: r.order.ascending, nullsFirst: false }).then(({ data, error }) => { setRows(data ?? []); if (error) setMsg(error.message); });
  }, [r]);
  const label = (c: string) => r.fields.find((f) => f.name === c)?.label ?? c;
  const cell = (row: any, c: string) => {
    const v = row[c];
    if (typeof v === "boolean") return <span className={`badge ${v ? "yes" : ""}`}>{v ? "Yes" : "No"}</span>;
    if (c === "status") return <span className={`badge ${v}`}>{v}</span>;
    if (c === "unit_price") return money(v);
    if (c === "rating") return "★".repeat(v ?? 0);
    const opt = r.fields.find((f) => f.name === c)?.options?.find((o) => o.value === v);
    return opt ? opt.label : String(v ?? "");
  };
  return (
    <>
      <div className="hub-head">
        <h1>{r.label}</h1>
        <Link href={`/hub/content/${r.key}/new`} className="btn btn-volt btn-sm">+ Add {r.singular}</Link>
      </div>
      {msg && <p className="err">{msg}</p>}
      <table className="tbl">
        <thead><tr>{r.list.map((c) => <th key={c}>{label(c)}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[pk]} className="click" onClick={() => router.push(`/hub/content/${r.key}/${row[pk]}`)}>
              {r.list.map((c, i) => <td key={c}>{i === 0 ? <b>{cell(row, c)}</b> : cell(row, c)}</td>)}
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={r.list.length} className="muted">Nothing here yet.</td></tr>}
        </tbody>
      </table>
    </>
  );
}
