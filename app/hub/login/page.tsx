"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient, hasSupabase } from "@/lib/supabase";
import { LogoMark } from "@/components/Logo";
import "../hub.css";

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function go(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const sb = browserClient();
    const res =
      mode === "in"
        ? await sb.auth.signInWithPassword({ email, password })
        : await sb.auth.signUp({ email, password, options: { data: { full_name: name } } });
    setBusy(false);
    if (res.error) return setMsg(res.error.message);
    if (mode === "up" && !res.data.session) return setMsg("Check your email to confirm your account, then sign in.");
    router.push("/hub");
    router.refresh();
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--royal)", padding: 20 }}>
      <form onSubmit={go} className="panel" style={{ width: "min(420px, 100%)", display: "grid", gap: 16, padding: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <LogoMark size={56} animated id="login" />
          <div><b style={{ font: "900 22px var(--head)", color: "var(--navy)" }}>Wavelength Hub</b><br /><span className="muted" style={{ fontSize: 14 }}>Staff sign in</span></div>
        </div>
        {!hasSupabase && <p className="notice">Supabase isn't configured. Add the keys from .env.example to sign in.</p>}
        {mode === "up" && <label className="field">Your name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>}
        <label className="field">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
        <label className="field">Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete={mode === "in" ? "current-password" : "new-password"} /></label>
        {msg && <p className="err" role="alert">{msg}</p>}
        <button className="btn btn-royal" disabled={busy}>{busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}</button>
        <button type="button" className="btn btn-line btn-sm" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "New team member? Create an account" : "Already have an account? Sign in"}
        </button>
        <p className="muted" style={{ fontSize: 13 }}>The first account created becomes the admin. Later accounts wait for an admin to approve them.</p>
      </form>
    </div>
  );
}
