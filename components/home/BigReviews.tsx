"use client";
import { useEffect, useState } from "react";
import type { Review } from "@/lib/data";

// Used only until real reviews are added in the Hub: short summaries of the business's Google reviews.
const SUMMARIES: [string, string][] = [
  ["Solar, a Sigenergy battery, a rewire and an EV charger, with communication praised throughout.", "Venetia Carter"],
  ["A 28-panel, two-battery system, handled professionally right through to the network operator.", "Paul Drew"],
  ["New fuse board, EV charger and reworked lighting. Efficient, polite and great at solving problems.", "Simon L"],
  ["Different array sizes modelled to help decide, and the work was done on time.", "Sarah Gobey"],
  ["Faulty inverter replaced, a battery added, and the fuse box and fire detectors updated.", "Margaret Palmer"],
  ["A large solar and battery installation, with strong after-sales support.", "Alan"],
];

/** One big review at a time on royal blue, rotating every six seconds. */
export function BigReviews({ reviews, rating }: { reviews: Review[]; rating: { label: string; count: number } }) {
  const real = reviews.length > 0;
  const items: [string, string][] = real ? reviews.slice(0, 8).map((r) => [r.body, r.author + (r.town ? ` · ${r.town}` : "")]) : SUMMARIES;
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  });
  const go = (n: number) => {
    setFade(true);
    setTimeout(() => { setI((n + items.length) % items.length); setFade(false); }, 250);
  };
  const [q, who] = items[i];
  return (
    <section className="band big-reviews" id="reviews">
      <div className="wrap">
        <div className="br-stars" aria-hidden="true">★★★★★</div>
        <p className={`br-quote ${fade ? "out" : ""}`} aria-live="polite">{real ? `“${q}”` : q}</p>
        <p className={`br-who ${fade ? "out" : ""}`}>{who}</p>
        <div className="br-dots">
          {items.map((_, k) => (
            <button key={k} type="button" aria-label={`Review ${k + 1}`} aria-current={k === i} onClick={() => go(k)} />
          ))}
        </div>
        <p className="br-note">{real ? `${rating.label} on Google · ${rating.count} reviews` : `Summaries of our Google reviews · ${rating.label} on Google, ${rating.count} reviews`}</p>
      </div>
    </section>
  );
}
