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

  const flashAndOpen = () => {
    const tl = gsap.timeline({ onComplete: () => { html().classList.remove("doors-on", "doors-first"); busy.current = false; } });
    tl.set(".doors .logo-bolt", { svgOrigin: "108 106", scale: 1, opacity: 1 })
      .to(".doors .dlogo", { opacity: 1, scale: 1, rotation: 0, duration: 0.45, ease: "back.out(2)" })
      .to(".doors .logo-bolt", { keyframes: [{ scale: 1.15, opacity: 0.3, duration: 0.06 }, { opacity: 1, duration: 0.06 }, { opacity: 0.4, duration: 0.05 }, { opacity: 1, duration: 0.05 }] })
      .to(".doors .dflash", { opacity: 1, duration: 0.08 }, "<+.1")
      .to(".doors .dflash", { opacity: 0, duration: 0.5 })
      .to(".doors .logo-bolt", { scale: 1.45, duration: 0.3, ease: "power3.out" }, "<-.4")
      .to(".doors .dlogo", { keyframes: [{ x: -6, rotation: -3 }, { x: 5, rotation: 2.5 }, { x: -3, rotation: -1 }, { x: 0, rotation: 0 }], duration: 0.35 }, "<")
      .to(".doors .logo-bolt", { scale: 1, duration: 0.25, ease: "power2.inOut" }, "+=.05")
      .to(".doors .dlogo", { opacity: 0, scale: 0.8, duration: 0.25, ease: "power2.in" }, "+=.05")
      .to(".doors .door.l", { xPercent: -101, duration: 0.7, ease: "expo.inOut" }, "-=.1")
      .to(".doors .door.r", { xPercent: 101, duration: 0.7, ease: "expo.inOut" }, "<");
  };

  const close = () =>
    new Promise<void>((res) => {
      html().classList.add("doors-on");
      gsap.timeline({ onComplete: res })
        .set(".doors .dlogo", { opacity: 0, scale: 0.55, rotation: -8 })
        .fromTo(".doors .door.l", { xPercent: -101 }, { xPercent: 0, duration: 0.5, ease: "power4.inOut" })
        .fromTo(".doors .door.r", { xPercent: 101 }, { xPercent: 0, duration: 0.5, ease: "power4.inOut" }, "<");
    });

  // First visit this session: the doors are already shut (set before paint), so flash and open.
  useEffect(() => {
    if (html().classList.contains("doors-first")) {
      if (reduce()) { html().classList.remove("doors-first"); return; }
      busy.current = true;
      gsap.set(".doors .door.l, .doors .door.r", { xPercent: 0 });
      html().classList.add("doors-on");
      gsap.set(".doors .dlogo", { opacity: 0, scale: 0.55, rotation: -8 });
      flashAndOpen();
    }
  }, []);

  // Page changes: shut the doors, change page, then open.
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
      close().then(() => {
        const safety = setTimeout(() => { waiting.current = null; flashAndOpen(); }, 5000);
        waiting.current = () => { clearTimeout(safety); waiting.current = null; window.lenis?.scrollTo(0, { immediate: true }); window.scrollTo(0, 0); flashAndOpen(); };
        router.push(url.pathname + url.search + url.hash);
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => { waiting.current?.(); }, [path]);

  return (
    <div className="doors" aria-hidden="true">
      <div className="door l"><div className="grain" /></div>
      <div className="door r"><div className="grain" /></div>
      <div className="dlogo"><LogoMark size={220} id="doors" /></div>
      <div className="dflash" />
    </div>
  );
}

/** Runs before the page paints: on the first visit of a session, start with the doors shut. */
export const DOORS_BOOT = `try{if(!sessionStorage.getItem('wl-doors')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('doors-first');sessionStorage.setItem('wl-doors','1');setTimeout(function(){document.documentElement.classList.remove('doors-first')},6000)}}catch(e){}`;
