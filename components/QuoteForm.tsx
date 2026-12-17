"use client";
import { useEffect, useState } from "react";
import { browserClient, hasSupabase } from "@/lib/supabase";
import { NEEDS } from "@/lib/photos";

/** The short quote form that sits at the bottom of every page. */
export function QuoteForm({ phone }: { phone: string }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", need: "", message: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  // The hero "what do you need?" bar pre-fills the dropdown.
  useEffect(() => {
    const on = (e: Event) => { const need = (e as CustomEvent<string>).detail; if (need) setF((x) => ({ ...x, need })); };
    window.addEventListener("wl:need", on);
    return () => window.removeEventListener("wl:need", on);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (f.website) return setState("done"); // bots fill the hidden field
    setState("sending");
    try {
      if (hasSupabase) {
        const { error } = await browserClient().from("enquiries").insert({
          name: f.name.trim(), phone: f.phone.trim() || null, email: f.email.trim() || null,
          interests: f.need ? [f.need] : [], message: f.message.trim() || null, source: "website quote form",
        });
        if (error) throw error;
      }
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done")
    return (
      <div className="qf-done">
        <span className="qf-tick" aria-hidden="true">✓</span>
        <h3>Thanks {f.name.split(" ")[0] || ""}, we&rsquo;ve got it.</h3>
        <p>One of the team will call you back, usually the same working day. Need us sooner? Call <a href={tel}>{phone}</a>.</p>
      </div>
    );

  return (
    <form className="qf" onSubmit={submit}>
      <label className="qf-field wide">
        What do you need?
        <select required value={f.need} onChange={set("need")}>
          <option value="" disabled>Choose one…</option>
          {NEEDS.map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="qf-field">Your name<input required autoComplete="name" value={f.name} onChange={set("name")} /></label>
      <label className="qf-field">Phone<input required type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} /></label>
      <label className="qf-field wide">Email <small>(optional)</small><input type="email" autoComplete="email" value={f.email} onChange={set("email")} /></label>
      <label className="qf-field wide">Anything else? <small>(optional)</small><textarea rows={2} value={f.message} onChange={set("message")} placeholder="e.g. 3-bed semi in Worthing, south-facing roof" /></label>
      <input className="qf-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} name="website" />
      <button className="btn btn-leaf qf-send" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Get my free quote"}</button>
      {state === "error" && <p className="qf-err">Sorry, that didn&rsquo;t send. Please call us on <a href={tel}>{phone}</a>.</p>}
      <p className="qf-small">No obligation. We&rsquo;ll only use your details to reply to you.</p>
    </form>
  );
}
