"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export function PostcodeStart({ label, tech }: { label?: string; tech?: string }) {
  const router = useRouter();
  const [pc, setPc] = useState("");
  const [err, setErr] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!POSTCODE_RE.test(pc.trim())) return setErr("Please enter a full UK postcode, like BN15 8TU.");
        const q = new URLSearchParams({ postcode: pc.trim().toUpperCase() });
        if (tech) q.set("tech", tech);
        router.push(`/find?${q}`);
      }}
    >
      {label && <label htmlFor="pc-start" className="finder-label">{label}</label>}
      <div className="postcode">
        <input id="pc-start" value={pc} onChange={(e) => { setPc(e.target.value); setErr(""); }} placeholder="Your postcode" autoComplete="postal-code" aria-describedby="pc-err" />
        <button className="btn btn-volt" type="submit">Find my energy tech →</button>
      </div>
      <p id="pc-err" role="alert" style={{ color: "var(--volt)", fontWeight: 600, marginTop: 8, minHeight: 22 }}>{err}</p>
    </form>
  );
}
