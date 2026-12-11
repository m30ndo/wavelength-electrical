"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { POSTCODE_RE } from "./PostcodeStart";

/** Slides in once the visitor scrolls past the hero, keeping the postcode box in reach. */
export function StickyBar({ rating }: { rating: { label: string; count: number } }) {
  const [show, setShow] = useState(false);
  const [pc, setPc] = useState("");
  const router = useRouter();
  useEffect(() => {
    const on = () => setShow(window.scrollY > 640);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`stickybar ${show ? "show" : ""}`} aria-hidden={!show}>
      <div className="wrap">
        <span className="rate"><span style={{ color: "var(--volt)", letterSpacing: 2 }}>★★★★★</span> <b>{rating.label}</b> on Google · {rating.count} reviews</span>
        <form onSubmit={(e) => { e.preventDefault(); const v = pc.trim(); router.push(POSTCODE_RE.test(v) ? `/find?postcode=${encodeURIComponent(v.toUpperCase())}` : "/find"); }}>
          <label htmlFor="sticky-pc" className="sr-only">Postcode</label>
          <input id="sticky-pc" value={pc} onChange={(e) => setPc(e.target.value)} placeholder="Your postcode" tabIndex={show ? 0 : -1} />
          <button className="btn btn-volt btn-sm" tabIndex={show ? 0 : -1}>Get started</button>
        </form>
      </div>
    </div>
  );
}
