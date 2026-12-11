"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { browserClient } from "@/lib/supabase";
import { money } from "@/lib/resources";
import { LogoMark } from "@/components/Logo";

type Item = { name: string; qty: number; unit_price: number; vat_rate: number };
type Kind = "quote" | "invoice";
const QUOTE_STATUS = ["draft", "sent", "accepted", "declined"];
const INVOICE_STATUS = ["draft", "sent", "paid", "overdue"];

export function DocEditor({ kind, id }: { kind: Kind; id: string }) {
  const router = useRouter();
  const table = kind === "quote" ? "quotes" : "invoices";
  const [doc, setDoc] = useState<any>(null);
  const [customers, setCustomers] = useState<any[]>([]);
  const [prices, setPrices] = useState<any[]>([]);
  const [company, setCompany] = useState<any>({});
  const [payments, setPayments] = useState<any>({});
  const [msg, setMsg] = useState("");
  const [print, setPrint] = useState(false);
  const [depositPct, setDepositPct] = useState(25);

  useEffect(() => {
    const sb = browserClient();
    sb.from(table).select("*").eq("id", id).single().then(({ data }) => setDoc(data));
    sb.from("customers").select("id,name,address,postcode,email,phone").order("name").then(({ data }) => setCustomers(data ?? []));
    sb.from("price_items").select("*").eq("active", true).order("sort").then(({ data }) => setPrices(data ?? []));
    sb.from("settings").select("key,value").in("key", ["company", "private_payments"]).then(({ data }) => {
      (data ?? []).forEach((r: any) => (r.key === "company" ? setCompany(r.value) : setPayments(r.value)));
    });
  }, [id, table]);

  const items: Item[] = doc?.items ?? [];
  const totals = useMemo(() => {
    const subtotal = items.reduce((a, i) => a + i.qty * i.unit_price, 0);
    const vat = items.reduce((a, i) => a + (i.qty * i.unit_price * i.vat_rate) / 100, 0);
    return { subtotal: +subtotal.toFixed(2), vat: +vat.toFixed(2), total: +(subtotal + vat).toFixed(2) };
  }, [items]);

  if (!doc) return <p>Loading…</p>;
  const customer = customers.find((c) => c.id === doc.customer_id);
  const setItems = (next: Item[]) => setDoc({ ...doc, items: next });
  const setItem = (i: number, patch: Partial<Item>) => setItems(items.map((it, n) => (n === i ? { ...it, ...patch } : it)));

  async function save(extra: Record<string, unknown> = {}) {
    const { id: _id, number: _n, created_at: _c, ...rest } = doc;
    const patch = { ...rest, ...totals, ...extra };
    const { error } = await browserClient().from(table).update(patch).eq("id", id);
    setMsg(error ? error.message : "Saved");
    if (!error) setDoc({ ...doc, ...patch });
  }

  async function makeInvoice(type: "deposit" | "final") {
    await save();
    const invItems: Item[] =
      type === "deposit"
        ? [{ name: `Deposit (${depositPct}%) for ${doc.number}${doc.title ? `: ${doc.title}` : ""}`, qty: 1, unit_price: +((totals.subtotal * depositPct) / 100).toFixed(2), vat_rate: totals.subtotal ? +((totals.vat / totals.subtotal) * 100).toFixed(2) : 0 }]
        : items;
    const sub = invItems.reduce((a, i) => a + i.qty * i.unit_price, 0);
    const vat = invItems.reduce((a, i) => a + (i.qty * i.unit_price * i.vat_rate) / 100, 0);
    const due = new Date(); due.setDate(due.getDate() + 14);
    const { data, error } = await browserClient().from("invoices").insert({
      quote_id: id, customer_id: doc.customer_id, kind: type, items: invItems,
      subtotal: +sub.toFixed(2), vat: +vat.toFixed(2), total: +(sub + vat).toFixed(2), due_date: due.toISOString().slice(0, 10),
    }).select("id").single();
    if (error) return setMsg(error.message);
    router.push(`/hub/invoices/${data.id}`);
  }

  if (print)
    return (
      <>
        <div className="hub-head no-print">
          <button className="btn btn-line btn-sm" onClick={() => setPrint(false)}>← Back to editing</button>
          <button className="btn btn-royal btn-sm" onClick={() => window.print()}>Print or save as PDF</button>
        </div>
        <div className="doc">
          <div className="doc-head">
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <LogoMark size={72} id="doc" />
              <div style={{ fontSize: 13.5 }}><b style={{ font: "900 20px var(--head)", color: "var(--navy)" }}>{company.name}</b><br />{company.address}<br />{company.phone}{company.email ? ` · ${company.email}` : ""}<br />VAT {company.vat}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ font: "900 30px var(--head)", color: "var(--royal)", textTransform: "uppercase" }}>{kind}</div>
              <b>{doc.number}</b><br />{new Date(doc.created_at).toLocaleDateString("en-GB")}
              {kind === "quote" && doc.valid_until && <><br />Valid until {new Date(doc.valid_until).toLocaleDateString("en-GB")}</>}
              {kind === "invoice" && doc.due_date && <><br />Due {new Date(doc.due_date).toLocaleDateString("en-GB")}</>}
            </div>
          </div>
          <p style={{ marginBottom: 20 }}><b>For:</b> {customer?.name}<br />{customer?.address}{customer?.postcode ? `, ${customer.postcode}` : ""}</p>
          {doc.title && <h2 style={{ fontSize: 22, marginBottom: 14 }}>{doc.title}</h2>}
          <table className="tbl" style={{ marginBottom: 18 }}>
            <thead><tr><th>Item</th><th className="num">Qty</th><th className="num">Price</th><th className="num">VAT</th><th className="num">Total</th></tr></thead>
            <tbody>{items.map((i, n) => <tr key={n}><td>{i.name}</td><td className="num">{i.qty}</td><td className="num">{money(i.unit_price)}</td><td className="num">{i.vat_rate}%</td><td className="num">{money(i.qty * i.unit_price)}</td></tr>)}</tbody>
          </table>
          <div style={{ marginLeft: "auto", width: 280, display: "grid", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>VAT</span><b>{money(totals.vat)}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", borderTop: "3px solid var(--navy)", paddingTop: 8, font: "900 20px var(--head)", color: "var(--navy)" }}><span>Total</span><span>{money(totals.total)}</span></div>
          </div>
          {doc.notes && <p style={{ marginTop: 24, whiteSpace: "pre-line" }}>{doc.notes}</p>}
          {kind === "invoice" && (payments.account_name || payments.payment_link) && (
            <div className="notice" style={{ marginTop: 24 }}>
              <b>How to pay</b><br />
              {payments.account_name && <>Bank transfer to {payments.account_name}, sort code {payments.sort_code}, account {payments.account_number}. Reference {doc.number}.<br /></>}
              {payments.payment_link && <>Pay by card: {payments.payment_link}</>}
            </div>
          )}
        </div>
      </>
    );

  const statuses = kind === "quote" ? QUOTE_STATUS : INVOICE_STATUS;
  return (
    <>
      <div className="hub-head">
        <div><Link href={`/hub/${table}`}>← {kind === "quote" ? "Quotes" : "Invoices"}</Link><h1 style={{ marginTop: 6 }}>{doc.number}</h1></div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          {msg && <span className="muted">{msg}</span>}
          <select value={doc.status} onChange={(e) => setDoc({ ...doc, status: e.target.value, ...(kind === "invoice" && e.target.value === "paid" ? { paid_at: new Date().toISOString() } : {}) })} style={{ padding: "10px 14px", border: "2px solid var(--line)", borderRadius: 12, fontWeight: 700 }}>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button className="btn btn-royal btn-sm" onClick={() => save()}>Save</button>
          <button className="btn btn-line btn-sm" onClick={async () => { await save(); setPrint(true); }}>Preview / PDF</button>
        </div>
      </div>

      <div className="form-grid" style={{ marginBottom: 18 }}>
        <label className="field">Customer
          <select value={doc.customer_id ?? ""} onChange={(e) => setDoc({ ...doc, customer_id: e.target.value || null })}>
            <option value="">Choose a customer</option>
            {customers.map((c) => <option key={c.id} value={c.id}>{c.name}{c.postcode ? ` (${c.postcode})` : ""}</option>)}
          </select>
          <small><Link href="/hub/content/customers/new">+ Add a new customer</Link></small>
        </label>
        {kind === "quote" ? (
          <label className="field">Valid until<input type="date" value={doc.valid_until ?? ""} onChange={(e) => setDoc({ ...doc, valid_until: e.target.value || null })} /></label>
        ) : (
          <label className="field">Due date<input type="date" value={doc.due_date ?? ""} onChange={(e) => setDoc({ ...doc, due_date: e.target.value || null })} /></label>
        )}
        {kind === "quote" && <label className="field wide">Title<input value={doc.title ?? ""} onChange={(e) => setDoc({ ...doc, title: e.target.value })} placeholder="e.g. 4.4 kWp solar + 10 kWh battery" /></label>}
      </div>

      <div className="panel" style={{ marginBottom: 18 }}>
        <table className="tbl items-tbl" style={{ border: 0 }}>
          <thead><tr><th style={{ width: "46%" }}>Item</th><th>Qty</th><th>Price (£)</th><th>VAT %</th><th className="num">Line total</th><th /></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i}>
                <td><input value={it.name} onChange={(e) => setItem(i, { name: e.target.value })} /></td>
                <td><input type="number" value={it.qty} min={0} step="any" onChange={(e) => setItem(i, { qty: +e.target.value })} /></td>
                <td><input type="number" value={it.unit_price} step="0.01" onChange={(e) => setItem(i, { unit_price: +e.target.value })} /></td>
                <td><input type="number" value={it.vat_rate} step="any" onChange={(e) => setItem(i, { vat_rate: +e.target.value })} /></td>
                <td className="num">{money(it.qty * it.unit_price)}</td>
                <td><button className="btn btn-line btn-sm" aria-label="Remove line" onClick={() => setItems(items.filter((_, n) => n !== i))}>×</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
          <select defaultValue="" onChange={(e) => { const p = prices.find((x) => x.id === e.target.value); if (p) setItems([...items, { name: p.name, qty: 1, unit_price: Number(p.unit_price), vat_rate: Number(p.vat_rate) }]); e.target.value = ""; }} style={{ padding: "10px 14px", border: "2px solid var(--line)", borderRadius: 12 }}>
            <option value="">+ Add from price list</option>
            {prices.map((p) => <option key={p.id} value={p.id}>{p.category}: {p.name} ({money(p.unit_price)})</option>)}
          </select>
          <button className="btn btn-line btn-sm" onClick={() => setItems([...items, { name: "", qty: 1, unit_price: 0, vat_rate: 20 }])}>+ Custom line</button>
        </div>
        <div style={{ marginLeft: "auto", width: 280, display: "grid", gap: 6, marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
          <div style={{ display: "flex", justifyContent: "space-between" }}><span>VAT</span><b>{money(totals.vat)}</b></div>
          <div style={{ display: "flex", justifyContent: "space-between", font: "900 20px var(--head)", color: "var(--navy)" }}><span>Total</span><span>{money(totals.total)}</span></div>
        </div>
      </div>

      <label className="field" style={{ marginBottom: 18 }}>Notes shown on the {kind}<textarea value={doc.notes ?? ""} onChange={(e) => setDoc({ ...doc, notes: e.target.value })} /></label>

      {kind === "quote" && (
        <div className="panel" style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <b>Turn into an invoice:</b>
          <label style={{ display: "flex", gap: 6, alignItems: "center" }}>Deposit <input type="number" value={depositPct} onChange={(e) => setDepositPct(+e.target.value)} style={{ width: 70, padding: 8, border: "1px solid var(--line)", borderRadius: 8 }} />%</label>
          <button className="btn btn-volt btn-sm" onClick={() => makeInvoice("deposit")}>Create deposit invoice</button>
          <button className="btn btn-line btn-sm" onClick={() => makeInvoice("final")}>Create full invoice</button>
        </div>
      )}
    </>
  );
}
