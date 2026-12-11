"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS: [string, string][] = [
  ["Tell us about your home", "Two minutes with our finder: postcode, home and what you're interested in."],
  ["Free survey", "One of our engineers visits, checks the roof and talks it all through."],
  ["Itemised quote", "Every part listed, with your projected savings in plain English."],
  ["Installation", "Fitted by our own team, usually in one to two days."],
  ["Switch-on and aftercare", "We register your system and stay on hand afterwards."],
];

/** "How it works": on wide screens the steps slide sideways as you scroll and the wave line draws itself. */
export function HowTrack() {
  const sec = useRef<HTMLElement>(null);
  // Layout effect so the pin is undone before React removes the section on a page change.
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !sec.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const s = sec.current!;
      const tr = s.querySelector<HTMLElement>(".how-track")!;
      const line = s.querySelector<SVGPathElement>(".how-line path")!;
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth + 80);
      const tw = gsap.to(tr, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: s, start: "top top", end: () => "+=" + (dist() + 400), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      gsap.to(line, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: s, start: "top top", end: () => "+=" + (dist() + 400), scrub: 0.6 } });
      s.querySelectorAll(".how-step").forEach((st) =>
        gsap.from(st, { opacity: 0.25, scale: 0.94, scrollTrigger: { trigger: st, containerAnimation: tw, start: "left 85%", end: "left 55%", scrub: true } }),
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="how-wrap">
    <section className="band white how" ref={sec}>
      <div className="wrap">
        <div style={{ maxWidth: 720 }}>
          <span className="eyebrow">How it works</span>
          <h2 style={{ marginTop: 12 }}>From first click to switch-on, in five easy steps.</h2>
        </div>
      </div>
      <div className="how-track">
        <svg className="how-line" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,30 C50,0 50,0 100,30 S150,60 200,30 S250,0 300,30 S350,60 400,30 S450,0 500,30 S550,60 600,30 S650,0 700,30 S750,60 800,30 S850,0 900,30 S950,60 1000,30" />
        </svg>
        {STEPS.map(([t, d], n) => (
          <div key={t} className="how-step">
            <span className="num">{n + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}
