"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { Icon } from "./Icon";

type NavItem = { href: string; label: string; icon?: string };

export function Header({ phone, rating, nav }: { phone: string; rating: { label: string; count: number }; nav: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const tel = `tel:${phone.replace(/\s/g, "")}`;

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  const all = [...nav.slice(0, 4), { href: "/our-systems", label: "Our systems", icon: "shield" }, ...nav.slice(4), { href: "/recent-work", label: "Recent work", icon: "home" }, { href: "/contact", label: "Contact", icon: "phone" }];

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            <span className="stars" aria-hidden="true">★★★★★</span> {rating.label} on Google · {rating.count} reviews
          </span>
          <span>
            MCS · RECC · NAPIT · <a href={tel}>Call {phone}</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="Wavelength Electrical home">
            <LogoMark size={64} animated id="hdr" />
          </Link>
          <nav className="nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(n.href + "/") ? "page" : undefined}>{n.icon && <Icon name={n.icon} size={22} variant="bare" />}{n.label}</Link>
            ))}
            <Link href="/find" className="btn btn-volt btn-sm" style={{ marginLeft: 8 }}>Free quote</Link>
          </nav>
          <button className={`burger ${open ? "x" : ""}`} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <i /><i /><i />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mmenu ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="mmenu-bg" />
        <svg className="mmenu-bolt" viewBox="80 50 56 112" aria-hidden="true">
          <path d="M118,52 L82,108 L104,108 L90,160 L134,94 L111,94 L130,52 Z" fill="#F8EC62" stroke="#0B1F3F" strokeWidth="3" strokeLinejoin="round" />
        </svg>
        <div className="mmenu-inner">
          <div className="mmenu-top">
            <LogoMark size={56} id="mm" />
            <button className="burger x on-blue" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}><i /><i /><i /></button>
          </div>
          <nav aria-label="Mobile">
            {all.map((n, i) => (
              <Link key={n.href} href={n.href} style={{ transitionDelay: open ? `${0.18 + i * 0.05}s` : "0s" }} tabIndex={open ? 0 : -1}>
                {n.icon && <Icon name={n.icon} size={34} variant="volt" />}
                <span>{n.label}</span>
                <b aria-hidden="true">→</b>
              </Link>
            ))}
          </nav>
          <div className="mmenu-cta" style={{ transitionDelay: open ? `${0.2 + all.length * 0.05}s` : "0s" }}>
            <Link href="/find" className="btn btn-volt" tabIndex={open ? 0 : -1}>Get my free quote</Link>
            <a href={tel} className="btn btn-ghost" tabIndex={open ? 0 : -1}>Call {phone}</a>
          </div>
        </div>
      </div>
    </>
  );
}
