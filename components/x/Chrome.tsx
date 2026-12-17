"use client";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** Thin volt progress line across the top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="sprog" style={{ scaleX: x }} aria-hidden="true" />;
}

/** Floating glass dock that slides up once you scroll past the hero, and tucks away at the quote form. */
export function FloatDock({ phone, links }: { phone: string; links: { href: string; label: string }[] }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const q = document.getElementById("quote");
    const on = () => {
      const past = window.scrollY > window.innerHeight * 0.7;
      const atQuote = q ? q.getBoundingClientRect().top < window.innerHeight * 0.75 : false;
      setShow(past && !atQuote);
      document.documentElement.classList.toggle("dock-on", past);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  return (
    <motion.nav className="dock" aria-label="Quick links" initial={false}
      animate={show ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      style={{ pointerEvents: show ? "auto" : "none" }}>
      <Link href="/" className="dock-logo" aria-label="Home"><img src="/logo.png" alt="" width={34} height={34} /></Link>
      <span className="dock-links">{links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</span>
      <a href={tel} className="dock-tel" aria-label={`Call ${phone}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h3l1.5 4.5L8 9a11 11 0 0 0 7 7l1.5-2.5L21 15v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
      </a>
      <a href="#quote" className="dock-cta"><span className="dock-plus" aria-hidden="true">+</span>Free quote</a>
    </motion.nav>
  );
}
