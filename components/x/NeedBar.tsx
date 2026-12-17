"use client";
import { NEEDS } from "@/lib/photos";

const CHIPS: [string, string][] = [
  ["Solar panels", "Solar panels"], ["Home battery", "Home battery"], ["EV charger", "EV charger"],
  ["Electrical work", "Electrical work (fuse board, rewire, lighting)"], ["Heat pump", "Heat pump"],
];

/** Hero "what do you need?" bar. Picking an option pre-fills the quote form and scrolls to it. */
export function NeedBar() {
  const go = (need: string) => {
    window.dispatchEvent(new CustomEvent("wl:need", { detail: need }));
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="need">
      <form className="need-bar" onSubmit={(e) => { e.preventDefault(); go(((e.currentTarget.elements.namedItem("need") as HTMLSelectElement).value) || ""); }}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="#F8EC62" stroke="#0B1F3F" strokeWidth="1.4" strokeLinejoin="round" /></svg>
        <label className="sr-only" htmlFor="need-sel">What do you need?</label>
        <select id="need-sel" name="need" defaultValue="">
          <option value="" disabled>What can we help you with?</option>
          {NEEDS.map((n) => <option key={n}>{n}</option>)}
        </select>
        <button type="submit" aria-label="Get a quote for this"><span aria-hidden="true">→</span></button>
      </form>
      <div className="need-chips">
        {CHIPS.map(([label, need]) => <button key={label} type="button" onClick={() => go(need)}>{label}</button>)}
      </div>
    </div>
  );
}
