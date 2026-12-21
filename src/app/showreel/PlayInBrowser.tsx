"use client";

import { useEffect, useState } from "react";

// The Unity web build lives in public/games-soup/play/. Until it is there, the button falls back to the video.
const BUILD = "/games-soup/play/index.html";

export default function PlayInBrowser() {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch(BUILD, { method: "HEAD" })
      .then((r) => setAvailable(r.ok))
      .catch(() => setAvailable(false));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!available) {
    return (
      <a href="#top" data-track="showreel-watch-video" onClick={(e) => { e.preventDefault(); document.querySelector("video")?.scrollIntoView({ behavior: "smooth", block: "center" }); }}
        className="px-6 py-3 rounded-full bg-white text-black font-bold hover:bg-fuchsia-200 transition-colors">
        ▶ Watch the reel
      </a>
    );
  }

  return (
    <>
      <button data-track="showreel-play-webgl" onClick={() => setOpen(true)}
        className="px-6 py-3 rounded-full bg-white text-black font-bold hover:bg-fuchsia-200 transition-colors">
        ▶ Play it in your browser
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Showreel, playable"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}>
          <div className="relative h-[88vh] aspect-[9/16] max-w-full" onClick={(e) => e.stopPropagation()}>
            <iframe src={BUILD} title="Games Soup showreel" className="w-full h-full rounded-2xl border border-white/15 bg-black" allow="autoplay; fullscreen" />
            {/* Outside the frame: the reel's own "Skip to menu" sits in its top-right corner. */}
            <button onClick={() => setOpen(false)} aria-label="Close"
              className="absolute -top-11 right-0 h-9 px-4 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-white/20">Close ✕</button>
          </div>
        </div>
      )}
    </>
  );
}
