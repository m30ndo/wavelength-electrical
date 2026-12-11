"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LogoMark } from "../Logo";
import { SERIES, type Video } from "@/lib/data";

function source(url: string) {
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{6,})/);
  if (yt) return { kind: "iframe" as const, src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const ig = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]+)/);
  if (ig) return { kind: "iframe" as const, src: `https://www.instagram.com/reel/${ig[1]}/embed/` };
  return { kind: "video" as const, src: url };
}

const SER_COL: Record<Video["series"], [string, string]> = {
  explains: ["#0032A1", "#fff"], install: ["#F8EC62", "#0B1F3F"], air: ["#0B1F3F", "#fff"], team: ["#DDE4EC", "#0B1F3F"],
};

/** A sideways rail of reels that open into a branded pop-up player with next and previous. */
export function VideoRail({ videos, instagram }: { videos: Video[]; instagram?: string }) {
  const list = videos.filter((v) => v.url);
  const rail = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [cur, setCur] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [prog, setProg] = useState(0);

  const step = (d: number) => {
    const r = rail.current;
    if (r?.firstElementChild) r.scrollBy({ left: d * ((r.firstElementChild as HTMLElement).offsetWidth + 18), behavior: "smooth" });
  };
  const show = (i: number) => { setProg(0); setPaused(false); setCur((i + list.length) % list.length); };
  const open = (i: number, from: HTMLButtonElement) => {
    opener.current = from;
    show(i);
    document.body.style.overflow = "hidden";
    window.lenis?.stop();
    requestAnimationFrame(() => {
      const p = player.current;
      if (!p || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = from.getBoundingClientRect(), b = p.getBoundingClientRect();
      gsap.fromTo(p, { x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: "0 0" }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: "expo.out" });
      gsap.from(".vp-meta > *, .vp-x", { opacity: 0, y: 20, stagger: 0.06, duration: 0.5, delay: 0.2, ease: "power3.out" });
    });
  };
  const close = () => {
    setCur(null);
    document.body.style.overflow = "";
    window.lenis?.start();
    opener.current?.focus();
  };

  useEffect(() => {
    if (cur === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(cur + 1);
      if (e.key === "ArrowLeft") show(cur - 1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });

  if (list.length === 0) return null;
  const v = cur !== null ? list[cur] : null;
  const s = v ? source(v.url!) : null;
  const [col, txt] = v ? SER_COL[v.series] ?? SER_COL.explains : ["#0032A1", "#fff"];
  let sx = 0;

  return (
    <section className="band vrail" id="videos">
      <div className="wrap">
        <div className="section-head">
          <div style={{ display: "grid", gap: 12 }}>
            <span className="eyebrow">Watch us work</span>
            <h2>Straight answers from our engineers.</h2>
          </div>
          <div className="vr-nav">
            <button type="button" onClick={() => step(-1)} aria-label="Previous videos">←</button>
            <button type="button" onClick={() => step(1)} aria-label="Next videos">→</button>
          </div>
        </div>
        <div className="vr-rail" ref={rail} tabIndex={0} aria-label="Videos" onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
          {list.map((x, i) => {
            const se = SERIES[x.series] ?? SERIES.explains;
            return (
              <button key={x.id ?? i} type="button" className={`vr-reel s-${x.series}`} onClick={(e) => open(i, e.currentTarget)} aria-label={`Play video: ${x.title}`}>
                {x.cover_url && <img src={x.cover_url} alt="" loading="lazy" />}
                <span className="vr-shade" />
                <span className="vr-logo"><LogoMark size={46} id={`vr${i}`} /></span>
                <span className="vr-play" aria-hidden="true">▶</span>
                <span className="vr-ser">{se.name}</span>
                <b>{x.title}</b>
              </button>
            );
          })}
        </div>
      </div>

      {v && s && (
        <div className="vp" role="dialog" aria-modal="true" aria-label={v.title} style={{ ["--sc" as string]: col, ["--st" as string]: txt }}>
          <div className="vp-bg" onClick={close} />
          <button className="vp-x" type="button" onClick={close} aria-label="Close video" autoFocus>✕</button>
          <div className="vp-box">
            <div className={`vp-player ${paused ? "paused" : ""}`} ref={player}
              onTouchStart={(e) => (sx = e.touches[0].clientX)}
              onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur! + (dx < 0 ? 1 : -1)); }}>
              {s.kind === "iframe" ? (
                <iframe key={s.src} title={v.title} src={s.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              ) : (
                <>
                  <video key={s.src} ref={vid} src={s.src} autoPlay muted={muted} playsInline
                    onClick={() => (vid.current?.paused ? vid.current.play() : vid.current?.pause())}
                    onPlay={() => setPaused(false)} onPause={() => setPaused(true)}
                    onTimeUpdate={(e) => { const t = e.currentTarget; setProg(t.duration ? (t.currentTime / t.duration) * 100 : 0); }}
                    onEnded={() => show(cur! + 1)} />
                  <button className="vp-big" type="button" aria-label="Play" onClick={() => vid.current?.play()}>▶</button>
                  <div className="vp-bar">
                    <button type="button" aria-label={paused ? "Play" : "Pause"} onClick={() => (paused ? vid.current?.play() : vid.current?.pause())}>{paused ? "▶" : "❚❚"}</button>
                    <div className="vp-prog" role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(prog)}
                      onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(), el = vid.current; if (el?.duration) el.currentTime = ((e.clientX - r.left) / r.width) * el.duration; }}>
                      <i style={{ width: `${prog}%` }} />
                    </div>
                    <button type="button" aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(!muted)}>{muted ? "🔇︎" : "🔊︎"}</button>
                    <button type="button" aria-label="Full screen" onClick={() => { try { player.current?.requestFullscreen?.(); } catch {} }}>⤢</button>
                  </div>
                </>
              )}
            </div>
            <div className="vp-meta">
              <span className="vp-ser">{(SERIES[v.series] ?? SERIES.explains).name}</span>
              <h3>{v.title}</h3>
              {instagram && <a href={instagram} target="_blank" rel="noopener noreferrer">More on Instagram →</a>}
              <div className="vr-nav">
                <button type="button" onClick={() => show(cur! - 1)} aria-label="Previous video">←</button>
                <button type="button" onClick={() => show(cur! + 1)} aria-label="Next video">→</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
