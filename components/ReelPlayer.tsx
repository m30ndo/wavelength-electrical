"use client";
import { useEffect, useState } from "react";

function embedFor(url: string) {
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{6,})/);
  if (yt) return { kind: "iframe" as const, src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const ig = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]+)/);
  if (ig) return { kind: "iframe" as const, src: `https://www.instagram.com/reel/${ig[1]}/embed/` };
  return { kind: "video" as const, src: url };
}

/** A reel cover that opens the video in a pop-up player. Supports uploads, YouTube and Instagram links. */
export function ReelPlayer({ url, title, children }: { url: string | null; title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);
  const e = url ? embedFor(url) : null;
  return (
    <>
      <button type="button" className="reel" style={{ border: 0, padding: 0, width: "100%", cursor: url ? "pointer" : "default", textAlign: "left" }} onClick={() => url && setOpen(true)} aria-label={url ? `Play: ${title}` : title}>
        {children}
      </button>
      {open && e && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(false)}>
          <div className="lightbox-inner" onClick={(ev) => ev.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setOpen(false)} aria-label="Close video">×</button>
            {e.kind === "iframe" ? (
              <iframe title={title} src={e.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <video src={e.src} controls autoPlay playsInline />
            )}
            <p className="lightbox-title">{title}</p>
          </div>
        </div>
      )}
    </>
  );
}
