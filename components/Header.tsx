"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

type NavItem = { href: string; label: string; icon?: string };

export function Header({ phone, rating, nav }: { phone: string; rating: { label: string; count: number }; nav: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const tel = `tel:${phone.replace(/\s/g, "")}`;

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);

  const more = [{ href: "/recent-work", label: "Our work" }, ...nav.slice(4), { href: "/contact", label: "Contact" }];

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>🌿 Trusted local installers · Lancing, West Sussex</span>
          <span className="topbar-r"><span className="stars" aria-hidden="true">★★★★★</span> {rating.label} on Google · MCS · NAPIT</span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="Wavelength Electrical home">
            <LogoMark size={56} id="hdr" />
            <span className="brand-text"><b>Wavelength</b><small>Electrical · Lancing</small></span>
          </Link>
          <nav className="nav" aria-label="Main">
            {[...nav.slice(0, 4), ...more.slice(0, 2)].map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(n.href + "/") ? "page" : undefined}>{n.label}</Link>
            ))}
          </nav>
          <div className="head-cta">
            <a href={tel} className="head-tel"><small>Call the team</small>{phone}</a>
            <a href="#quote" className="btn btn-leaf btn-sm">Free quote</a>
          </div>
          <button className="mburger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div id="mobile-menu" className={`mnav ${open ? "open" : ""}`} hidden={!open}>
          <nav className="wrap" aria-label="Mobile">
            {[...nav.slice(0, 4), ...more].map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>
            ))}
            <div className="mnav-cta">
              <a href="#quote" className="btn btn-leaf" onClick={() => setOpen(false)}>Get a free quote</a>
              <a href={tel} className="btn btn-line">Call {phone}</a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
