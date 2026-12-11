"use client";
import { useEffect, useRef } from "react";

/** Oscilloscope-style waves drifting behind the homepage hero. */
export function HeroWaves() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = () => { cv.width = cv.offsetWidth * devicePixelRatio; cv.height = cv.offsetHeight * devicePixelRatio; };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const waves: [number, number, number, string, number][] = [
      [0.06, 1.1, 0.9, "rgba(43,125,225,.9)", 2],
      [0.04, 0.7, 1.4, "rgba(150,195,250,.55)", 1.5],
      [0.025, 1.7, 2.2, "rgba(248,236,98,.75)", 2],
    ];
    let raf = 0;
    const draw = (now: number) => {
      const t = now / 1000, W = cv.width, H = cv.height;
      cx.clearRect(0, 0, W, H);
      for (const [amp, len, sp, col, lw] of waves) {
        cx.beginPath();
        cx.strokeStyle = col;
        cx.lineWidth = lw * devicePixelRatio;
        for (let x = 0; x <= W; x += 8) {
          const y = H * 0.62 + Math.sin((x / W) * 6.28 * len * 2 - t * sp) * H * amp;
          x ? cx.lineTo(x, y) : cx.moveTo(x, y);
        }
        cx.stroke();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} className="hero-waves" aria-hidden="true" />;
}
