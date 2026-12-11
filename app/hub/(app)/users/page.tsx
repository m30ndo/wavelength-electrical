"use client";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase";

const ROLES = ["pending", "admin", "office", "engineer"];

export default function Users() {
  const [rows, setRows] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const load = () => browserClient().from("profiles").select("*").order("created_at").then(({ data }) => setRows(data ?? []));
  useEffect(() => { load(); }, []);
  return (
    <>
      <div className="hub-head"><h1>Users</h1>{msg && <span className="muted">{msg}</span>}</div>
      <p className="muted" style={{ marginBottom: 14 }}>New team members create an account on the Hub sign-in page, then appear here as "pending" until you give them a role.</p>
      <table className="tbl">
        <thead><tr><th>Name</th><th>Joined</th><th>Role</th></tr></thead>
        <tbody>
          {rows.map((u) => (
            <tr key={u.id}>
              <td><b>{u.full_name}</b></td>
              <td>{new Date(u.created_at).toLocaleDateString("en-GB")}</td>
              <td>
                <select value={u.role} onChange={async (e) => { const { error } = await browserClient().from("profiles").update({ role: e.target.value }).eq("id", u.id); setMsg(error ? error.message : "Saved"); load(); }} style={{ padding: 8, borderRadius: 8, border: "1px solid var(--line)" }}>
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
