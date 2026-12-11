"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


/** Site-wide motion (normal browser scrolling): header that hides on scroll down, magnetic buttons, tilting tiles and section reveals. */
export function SiteMotion() {
  const path = usePathname();

  // The header, once.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("motion");
    const header = document.querySelector<HTMLElement>(".header");
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle("solid", y > 60);
        const doorsOn = document.documentElement.classList.contains("doors-on");
        header.classList.toggle("hide", y > 500 && y > last && !doorsOn);
      }
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("motion");
    };
  }, []);

  // Per page: magnetic buttons, tilt tiles, reveals.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>(".btn-volt, .btn-royal, .mag").forEach((b) => {
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
        };
        const leave = () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.4)" });
        b.addEventListener("pointermove", move);
        b.addEventListener("pointerleave", leave);
        offs.push(() => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", leave); });
      });
      document.querySelectorAll<HTMLElement>(".tilt").forEach((t) => {
        const move = (e: PointerEvent) => {
          const r = t.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(t, { rotateY: x * 7, rotateX: -y * 7, transformPerspective: 900, duration: 0.5, ease: "power3.out" });
        };
        const leave = () => gsap.to(t, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1,.5)" });
        t.addEventListener("pointermove", move);
        t.addEventListener("pointerleave", leave);
        offs.push(() => { t.removeEventListener("pointermove", move); t.removeEventListener("pointerleave", leave); });
      });
      ScrollTrigger.batch(".rv", { start: "top 88%", onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "expo.out" }) });
    });
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(refresh); offs.forEach((f) => f()); ctx.revert(); };
  }, [path]);

  return null;
}
