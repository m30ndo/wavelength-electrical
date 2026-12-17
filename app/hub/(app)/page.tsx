"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase";
import { STATUS_LABELS, money } from "@/lib/resources";
import { Icon } from "@/components/Icon";

type Enq = { id: string; name: string | null; postcode: string | null; interests: string[]; status: string; created_at: string; source: string | null };

export default function Dashboard() {
  const [enq, setEnq] = useState<Enq[]>([]);
  const [quotes, setQuotes] = useState<{ status: string; total: number }[]>([]);
  const [invoices, setInvoices] = useState<{ status: string; total: number }[]>([]);

  useEffect(() => {
    const sb = browserClient();
    sb.from("enquiries").select("id,name,postcode,interests,status,created_at,source").order("created_at", { ascending: false }).limit(300).then(({ data }) => setEnq((data as Enq[]) ?? []));
    sb.from("quotes").select("status,total").then(({ data }) => setQuotes(data ?? []));
    sb.from("invoices").select("status,total").then(({ data }) => setInvoices(data ?? []));
  }, []);

  const month = new Date(); month.setDate(1); month.setHours(0, 0, 0, 0);
  const thisMonth = enq.filter((e) => new Date(e.created_at) >= month);
  const quotesOut = quotes.filter((q) => q.status === "sent");
  const owed = invoices.filter((i) => i.status === "sent" || i.status === "overdue").reduce((a, i) => a + Number(i.total), 0);
  const won = enq.filter((e) => e.status === "won").length;
  const decided = enq.filter((e) => e.status === "won" || e.status === "lost").length;

  const sources = Object.entries(enq.reduce<Record<string, number>>((a, e) => ((a[e.source ?? "unknown"] = (a[e.source ?? "unknown"] ?? 0) + 1), a), {}));

  return (
    <>
      <div className="hub-head">
        <h1>Dashboard</h1>
        <Link href="/hub/quotes/new" className="btn btn-volt btn-sm">+ New quote</Link>
      </div>
      <div className="kpis">
        <div className="kpi"><Icon name="mail" size={48} /><div><b>{thisMonth.length}</b><span>Enquiries this month</span></div></div>
        <div className="kpi"><Icon name="quote" size={48} /><div><b>{quotesOut.length}</b><span>Quotes awaiting reply ({money(quotesOut.reduce((a, q) => a + Number(q.total), 0))})</span></div></div>
        <div className="kpi"><Icon name="invoice" size={48} /><div><b>{money(owed)}</b><span>Money owed</span></div></div>
        <div className="kpi"><Icon name="star" size={48} variant="volt" /><div><b>{decided ? Math.round((won / decided) * 100) : 0}%</b><span>Win rate ({won} won)</span></div></div>
      </div>

      <div className="panel" style={{ marginBottom: 22 }}>
        <div className="hub-head" style={{ marginBottom: 12 }}><h3>Pipeline</h3><Link href="/hub/enquiries">All enquiries →</Link></div>
        <div className="board">
          {Object.entries(STATUS_LABELS).map(([k, label]) => {
            const items = enq.filter((e) => e.status === k);
            return (
              <div className="col" key={k}>
                <h4>{label} <span className="badge">{items.length}</span></h4>
                {items.slice(0, 8).map((e) => (
                  <Link key={e.id} href={`/hub/enquiries/${e.id}`} className="lead-card">
                    <b>{e.name ?? "No name"}</b>
                    <span>{[e.postcode, e.interests.join(", ")].filter(Boolean).join(" · ")}</span>
                    <span className="muted" style={{ fontSize: 12 }}>{new Date(e.created_at).toLocaleDateString("en-GB")}</span>
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="panel">
        <h3 style={{ marginBottom: 12 }}>Where enquiries come from</h3>
        {sources.length === 0 ? <p className="muted">No enquiries yet. They'll appear here as soon as someone uses the finder on the website.</p> : (
          <table className="tbl"><tbody>{sources.map(([s, n]) => <tr key={s}><td>{s}</td><td className="num">{n}</td></tr>)}</tbody></table>
        )}
      </div>
    </>
  );
}
