"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { Icon } from "./Icon";
import { CHARACTER_FOR, SunPanel } from "./Characters";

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

  const services = nav.slice(0, 4);
  const more = [
    { href: "/our-systems", label: "Our systems", icon: "shield" },
    { href: "/recent-work", label: "Recent work", icon: "star" },
    ...nav.slice(4),
    { href: "/contact", label: "Contact", icon: "phone" },
  ];
  const tab = open ? 0 : -1;

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            Trusted local installers · Lancing, West Sussex
          </span>
          <span>
            <span className="stars" aria-hidden="true">★★★★★</span> {rating.label} on Google · <a href={tel}>Call {phone}</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="Wavelength Electrical home">
            <LogoMark size={60} id="hdr" />
            <span className="brand-text"><b>Wavelength</b><small>Electrical · Lancing</small></span>
          </Link>
          <nav className="nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(n.href + "/") ? "page" : undefined}>{n.icon && <Icon name={n.icon} size={22} variant="bare" />}{n.label}</Link>
            ))}
            <a href="#quote" className="btn btn-volt btn-sm" style={{ marginLeft: 8 }}>Free quote</a>
          </nav>
          <a href={tel} className="mcall" aria-label={`Call ${phone}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.6 3h3l1.5 4.5-2.2 1.6a12 12 0 0 0 6 6l1.6-2.2L21 14.4v3c0 1.4-1.2 2.6-2.6 2.6C10 19.6 4.4 14 4 5.6 4 4.2 5.2 3 6.6 3Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /></svg>
          </a>
          <button className={`burger2 ${open ? "x" : ""}`} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span className="bars" aria-hidden="true"><i /><i /><i /></span>
            <span className="lbl">{open ? "Close" : "Menu"}</span>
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
            <Link href="/" className="brand" tabIndex={tab}>
              <LogoMark size={52} id="mm" />
              <span className="brand-text light"><b>Wavelength</b><small>Electrical · Sussex</small></span>
            </Link>
            <button className="burger2 x on-blue" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={tab}>
              <span className="bars" aria-hidden="true"><i /><i /><i /></span>
              <span className="lbl">Close</span>
            </button>
          </div>

          <p className="mm-label">What we fit</p>
          <nav className="mm-tiles" aria-label="Services">
            {services.map((n, i) => {
              const Art = (n.icon && CHARACTER_FOR[n.icon]) || SunPanel;
              return (
                <Link key={n.href} href={n.href} className={`mm-tile mt${i}`} style={{ transitionDelay: open ? `${0.2 + i * 0.06}s` : "0s" }} tabIndex={tab} aria-current={path === n.href ? "page" : undefined}>
                  <span className="mm-art"><Art size={92} /></span>
                  <span className="mm-name">{n.label}</span>
                </Link>
              );
            })}
          </nav>

          <p className="mm-label">Wavelength</p>
          <nav className="mm-list" aria-label="Mobile">
            {more.map((n, i) => (
              <Link key={n.href} href={n.href} style={{ transitionDelay: open ? `${0.4 + i * 0.04}s` : "0s" }} tabIndex={tab} aria-current={path === n.href ? "page" : undefined}>
                <Icon name={n.icon ?? "wave"} size={34} variant="volt" />
                <span>{n.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mmenu-cta" style={{ transitionDelay: open ? "0.65s" : "0s" }}>
            <p className="mm-rating"><span className="stars" aria-hidden="true">★★★★★</span> {rating.label} on Google · {rating.count} reviews</p>
            <a href="#quote" className="btn btn-volt" tabIndex={tab} onClick={() => setOpen(false)}>Get my free quote →</a>
            <a href={tel} className="btn btn-ghost" tabIndex={tab}>Call {phone}</a>
          </div>
        </div>
      </div>
    </>
  );
}
