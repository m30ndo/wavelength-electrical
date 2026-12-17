"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed hero background: a muted looping video when one is set in the Hub,
 * otherwise the poster photo with a slow drift. Soft brand-coloured light moves behind it all.
 * Respects reduced motion and data-saver.
 */
export function HeroMedia({ video, poster }: { video?: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [useVideo, setUseVideo] = useState(false);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setUseVideo(!!video && !still && !save);
  }, [video]);
  return (
    <div className="hm" aria-hidden="true">
      {useVideo ? (
        <video ref={ref} className="hm-media" src={video} poster={poster} autoPlay muted loop playsInline preload="metadata" />
      ) : (
        <img className="hm-media hm-drift" src={poster} alt="" />
      )}
      <span className="hm-tint" />
      <span className="hm-glow g1" />
      <span className="hm-glow g2" />
      <span className="hm-glow g3" />
      <span className="hm-grain" />
    </div>
  );
}
