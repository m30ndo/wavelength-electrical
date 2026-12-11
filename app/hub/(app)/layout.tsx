"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase";
import { RESOURCES } from "@/lib/resources";
import { Icon } from "@/components/Icon";
import { LogoMark } from "@/components/Logo";
import "../hub.css";

type Profile = { full_name: string | null; role: string };

export default function HubShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);

  useEffect(() => {
    const sb = browserClient();
    sb.auth.getUser().then(async ({ data }) => {
      if (!data.user) return router.replace("/hub/login");
      const { data: p } = await sb.from("profiles").select("full_name, role").eq("id", data.user.id).single();
      setProfile(p ?? null);
    });
  }, [router]);

  const link = (href: string, label: string, icon: string) => (
    <Link key={href} href={href} className={path === href || (href !== "/hub" && path.startsWith(href)) ? "on" : ""}>
      <Icon name={icon} size={22} variant="inverse" /> {label}
    </Link>
  );

  if (profile === undefined) return <div style={{ padding: 40 }}>Loading…</div>;
  if (!profile || profile.role === "pending")
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 20 }}>
        <div className="panel" style={{ maxWidth: 460, display: "grid", gap: 12 }}>
          <h2>Waiting for approval</h2>
          <p>Your account has been created. An admin needs to approve it in Hub › Users before you can get in.</p>
          <button className="btn btn-line" onClick={async () => { await browserClient().auth.signOut(); router.replace("/hub/login"); }}>Sign out</button>
        </div>
      </div>
    );

  return (
    <div className="hub">
      <aside className="hub-side">
        <Link href="/hub" className="brand-h"><LogoMark size={40} id="side" /> Wavelength Hub</Link>
        {link("/hub", "Dashboard", "hub")}
        <h6>CRM</h6>
        {link("/hub/enquiries", "Enquiries", "mail")}
        {link("/hub/quotes", "Quotes", "quote")}
        {link("/hub/invoices", "Invoices", "invoice")}
        {RESOURCES.filter((r) => r.group === "CRM").map((r) => link(`/hub/content/${r.key}`, r.label, r.icon))}
        <h6>Website</h6>
        {RESOURCES.filter((r) => r.group === "Website").map((r) => link(`/hub/content/${r.key}`, r.label, r.icon))}
        {link("/hub/settings", "Site settings & branding", "brand")}
        {link("/hub/social", "Social channels", "social")}
        {profile.role === "admin" && link("/hub/users", "Users", "team")}
        <div style={{ marginTop: "auto", paddingTop: 20, display: "grid", gap: 6 }}>
          <a href="/" target="_blank" rel="noreferrer"><Icon name="home" size={22} variant="inverse" /> View website</a>
          <span style={{ fontSize: 12.5, padding: "0 10px" }}>{profile.full_name} · {profile.role}</span>
          <a href="#" onClick={async (e) => { e.preventDefault(); await browserClient().auth.signOut(); router.replace("/hub/login"); }}>Sign out</a>
        </div>
      </aside>
      <div className="hub-main">{children}</div>
    </div>
  );
}
