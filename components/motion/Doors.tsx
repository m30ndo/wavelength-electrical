"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { LogoMark } from "../Logo";

/** Royal-blue doors that close around the logo, flash the bolt and part again. Plays on the first visit and on page changes. */
export function Doors() {
  const router = useRouter();
  const path = usePathname();
  const waiting = useRef<null | (() => void)>(null);
  const busy = useRef(false);

  const html = () => document.documentElement;
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animDone = useRef(false);
  const routeDone = useRef(false);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Doors slide in from both sides and meet in the middle. */
  const shut = (tl: gsap.core.Timeline) =>
    tl.set(".doors .dlogo", { opacity: 0, scale: 0.4, rotation: -10 })
      .fromTo(".doors .door.l", { x: 0, xPercent: -101 }, { xPercent: 0, duration: 0.5, ease: "power4.inOut" })
      .fromTo(".doors .door.r", { x: 0, xPercent: 101 }, { xPercent: 0, duration: 0.5, ease: "power4.inOut" }, "<")
      .to(".doors .seam", { opacity: 1, duration: 0.15 }, "-=.05");

  /** The logo pops onto the closed doors, the bolt flashes and the logo gives a little shake. */
  const pop = (tl: gsap.core.Timeline) =>
    tl.set(".doors .logo-bolt", { svgOrigin: "108 106", scale: 1, opacity: 1 })
      .to(".doors .dlogo", { opacity: 1, scale: 1, rotation: 0, duration: 0.45, ease: "back.out(2.2)" })
      .to(".doors .logo-bolt", { keyframes: [{ scale: 1.15, opacity: 0.3, duration: 0.06 }, { opacity: 1, duration: 0.06 }, { opacity: 0.4, duration: 0.05 }, { opacity: 1, duration: 0.05 }] })
      .to(".doors .dflash", { opacity: 1, duration: 0.08 }, "<+.1")
      .to(".doors .dflash", { opacity: 0, duration: 0.45 })
      .to(".doors .logo-bolt", { scale: 1.4, duration: 0.25, ease: "power3.out" }, "<-.35")
      .to(".doors .dlogo", { keyframes: [{ x: -6, rotation: -3 }, { x: 5, rotation: 2.5 }, { x: -3, rotation: -1 }, { x: 0, rotation: 0 }], duration: 0.35 }, "<")
      .to(".doors .logo-bolt", { scale: 1, duration: 0.2, ease: "power2.inOut" });

  /** The reverse: logo pops out, then the doors slide apart to reveal the page. */
  const reveal = () => {
    if (safety.current) clearTimeout(safety.current);
    gsap.timeline({ onComplete: () => { html().classList.remove("doors-on", "doors-first"); busy.current = false; } })
      .to(".doors .dlogo", { scale: 0.4, opacity: 0, rotation: 10, duration: 0.3, ease: "back.in(2)" })
      .to(".doors .seam", { opacity: 0, duration: 0.1 }, "-=.05")
      .to(".doors .door.l", { xPercent: -101, duration: 0.65, ease: "expo.inOut" })
      .to(".doors .door.r", { xPercent: 101, duration: 0.65, ease: "expo.inOut" }, "<");
  };
  const tryReveal = () => {
    if (animDone.current && routeDone.current) { animDone.current = false; routeDone.current = false; reveal(); }
  };

  // First visit this session: the doors start shut (set before paint), so pop the logo and open.
  useEffect(() => {
    if (!html().classList.contains("doors-first")) return;
    if (reduce()) { html().classList.remove("doors-first"); return; }
    busy.current = true;
    html().classList.add("doors-on");
    gsap.set(".doors .door.l, .doors .door.r", { x: 0, xPercent: 0 });
    gsap.set(".doors .seam", { opacity: 1 });
    gsap.set(".doors .dlogo", { opacity: 0, scale: 0.4, rotation: -10 });
    pop(gsap.timeline({ delay: 0.15, onComplete: reveal }));
  }, []);

  // Page changes: doors shut, logo pops, then the new page loads behind them and the doors open.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce() || busy.current) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target || a.hasAttribute("download") || a.dataset.noDoors !== undefined) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//") || href.startsWith("/hub")) return;
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname) return;
      e.preventDefault();
      e.stopPropagation();
      busy.current = true;
      animDone.current = false;
      routeDone.current = false;
      html().classList.add("doors-on");
      router.prefetch(url.pathname + url.search);
      const tl = gsap.timeline({ onComplete: () => { animDone.current = true; tryReveal(); } });
      shut(tl);
      // Load the new page only once the doors have met in the middle.
      tl.add(() => {
        waiting.current = () => { waiting.current = null; window.lenis?.scrollTo(0, { immediate: true }); window.scrollTo(0, 0); routeDone.current = true; tryReveal(); };
        safety.current = setTimeout(() => { waiting.current = null; routeDone.current = true; animDone.current = true; tryReveal(); }, 6000);
        router.push(url.pathname + url.search + url.hash);
      });
      pop(tl);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => { waiting.current?.(); }, [path]);

  return (
    <div className="doors" aria-hidden="true">
      <div className="door l"><div className="grain" /></div>
      <div className="door r"><div className="grain" /></div>
      <div className="seam" />
      <div className="dlogo"><LogoMark size={220} id="doors" /></div>
      <div className="dflash" />
    </div>
  );
}

/** Runs before the page paints: on the first visit of a session, start with the doors shut. */
export const DOORS_BOOT = `try{if(!sessionStorage.getItem('wl-doors')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('doors-first');sessionStorage.setItem('wl-doors','1');setTimeout(function(){document.documentElement.classList.remove('doors-first')},6000)}}catch(e){}`;
