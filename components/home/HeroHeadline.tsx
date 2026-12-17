"use client";
import { Fragment, useEffect, useState } from "react";

/* Animated homepage headline.
   Line 1 is the main title (highlight shown in yellow). Extra lines come from
   Hub > Site settings > Homepage hero > "Extra headline lines". Wrap words in
   *asterisks* to show them in yellow. Lines rise in word by word, hold, then
   lift out for the next one, and loop. All lines sit in the same grid cell so
   the hero never jumps in height. */

type Word = { t: string; hi: boolean };

function parse(text: string): Word[] {
  const out: Word[] = [];
  text.split(/(\*[^*]+\*)/).forEach((chunk) => {
    const hi = /^\*[^*]+\*$/.test(chunk);
    (hi ? chunk.slice(1, -1) : chunk).split(/\s+/).filter(Boolean).forEach((t) => out.push({ t, hi }));
  });
  return out;
}

const STAGGER = 70; // ms between words
const IN_MS = 750;

export function HeroHeadline({ title, highlight, lines = [], hold = 2 }: { title: string; highlight?: string; lines?: string[]; hold?: number }) {
  const first = highlight && title.includes(highlight) ? title.replace(highlight, `*${highlight.trim()}*`) : title;
  const all = [first, ...lines.map((l) => l.trim()).filter(Boolean)].map(parse);
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [motionOk, setMotionOk] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Wait for the intro doors to open before starting the clock.
    const html = document.documentElement;
    const check = () => { if (!html.classList.contains("doors-on") && !html.classList.contains("doors-first")) { setReady(true); return true; } return false; };
    if (check()) return;
    const mo = new MutationObserver(() => { if (check()) mo.disconnect(); });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    if (all.length < 2 || !motionOk || !ready) return;
    const inTime = IN_MS + (all[idx].length - 1) * STAGGER;
    const t = setTimeout(() => {
      setPrev(idx);
      setIdx((idx + 1) % all.length);
    }, inTime + Math.max(0.5, hold) * 1000);
    return () => clearTimeout(t);
  }, [idx, all.length, hold, motionOk, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <h1 className="hh" style={{ marginTop: 22 }}>
      <span className="sr-only">{title}</span>
      <span className="hh-stack" aria-hidden="true">
        {all.map((words, i) => (
          <span key={i} className={`hh-line${i === idx ? " in" : i === prev ? " out" : ""}`}>
            {words.map((w, j) => {
              const inner = <span style={{ ["--d" as string]: `${(i === idx && i !== 0 || prev !== null ? 450 : 0) + j * STAGGER}ms` }}>{w.t}</span>;
              return (
                <Fragment key={j}>
                  <span className="w">{w.hi ? <em>{inner}</em> : inner}</span>{" "}
                </Fragment>
              );
            })}
          </span>
        ))}
      </span>
    </h1>
  );
}
