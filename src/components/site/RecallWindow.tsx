"use client";

import { useEffect, useRef, useState } from "react";
import Beats, { type Beat } from "./Beats";

// The Recall Lab window in the hero: loops a recording with the four beats underneath (the active beat follows
// video.currentTime). From sm up it is the 16:9 wide loop; below sm a 9:16 phone loop with the same beat times.
// The source is picked on mount, so only one video downloads; before that a <picture> shows the right poster.
// Play opens the live WebGL build in a full-screen overlay; any link to #play-recall on the page opens it too.
const WIDE = { video: "/recall-lab/recall-wide.mp4", poster: "/recall-lab/recall-wide.jpg" };
const PHONE = { video: "/recall-lab/recall-phone.mp4", poster: "/recall-lab/recall-phone.jpg" };
const WIDE_QUERY = "(min-width: 640px)";
const BUILD = "/recall-lab/index.html"; // Unity web build, about 15 MB; loads only when the overlay opens
const PLAY_HASH = "#play-recall";

// `at` = second in the 29.6 s loop where each beat starts (from the recording).
const STEPS: (Beat & { at: number })[] = [
    { title: "Play", at: 0.4, step: 2, kind: "minim" },
    { title: "Replay from the record", at: 11.4, step: 2, kind: "minim" },
    { title: "Verify the hash chain", at: 20.9, step: 4, kind: "semibreve" },
    { title: "Tamper, and the chain breaks", at: 24.2, step: 7, kind: "minim" },
];

function Overlay({ onClose }: { onClose: () => void }) {
    const close = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        close.current?.focus();
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
        window.addEventListener("keydown", onKey);
        return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
    }, [onClose]);
    return (
        <div role="dialog" aria-modal="true" aria-label="Recall Lab, playable" className="fixed inset-0 z-[100] bg-ink text-vellum flex flex-col">
            <div className="flex items-center gap-4 px-4 h-12 border-b border-vellum/25">
                <span className="font-bold">Recall Lab</span>
                <span className="hidden sm:inline text-vellum/75 truncate">
                    Spin a few times, then press <b className="text-vellum">Recall</b>: pick a round, step through it, <b className="text-vellum">Verify</b> it, then try <b className="text-vellum">Tamper</b>.
                </span>
                <span className="ml-auto flex items-center gap-4 shrink-0">
                    <a href={BUILD} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">New tab ↗</a>
                    <button ref={close} type="button" onClick={onClose} className="px-3 py-1 border border-vellum/60 hover:bg-vellum hover:text-ink transition-colors">Close ✕</button>
                </span>
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center p-2 sm:p-6">
                <div className="w-full max-h-full aspect-video max-w-[calc((100vh-7rem)*16/9)] overflow-hidden bg-black">
                    <iframe src={BUILD} title="Recall Lab, playable" className="w-full h-full" allow="fullscreen" />
                </div>
            </div>
        </div>
    );
}

export default function RecallWindow() {
    const ref = useRef<HTMLVideoElement>(null);
    const [active, setActive] = useState<number | null>(null);
    const [wide, setWide] = useState<boolean | null>(null); // null until mounted: poster only, no video yet
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia(WIDE_QUERY);
        const on = () => setWide(mq.matches);
        on();
        mq.addEventListener("change", on);
        return () => mq.removeEventListener("change", on);
    }, []);

    // Follow the loop with the step chips.
    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        const onTime = () => {
            let cur = 0;
            STEPS.forEach((s, i) => { if (v.currentTime >= s.at) cur = i; });
            setActive(cur);
        };
        v.addEventListener("timeupdate", onTime);
        return () => v.removeEventListener("timeupdate", onTime);
    }, [wide]);

    // #play-recall anywhere on the page opens the overlay.
    useEffect(() => {
        const start = () => {
            if (window.location.hash !== PLAY_HASH) return;
            setOpen(true);
            history.replaceState(null, "", window.location.pathname);
        };
        start();
        window.addEventListener("hashchange", start);
        return () => window.removeEventListener("hashchange", start);
    }, []);

    const seek = (i: number) => {
        if (ref.current) ref.current.currentTime = STEPS[i].at;
        setActive(i);
    };

    return (
        <div>
            <div className="border border-ink p-1.5 md:p-2">
                <div className="relative aspect-[9/16] sm:aspect-video bg-black">
                    {wide === null ? (
                        <picture>
                            <source media={WIDE_QUERY} srcSet={WIDE.poster} />
                            <img src={PHONE.poster} alt="Recall Lab in recall mode: round history, round data and replay controls beside the reels"
                                className="absolute inset-0 w-full h-full object-cover" />
                        </picture>
                    ) : (
                        <video key={wide ? "wide" : "phone"} ref={ref} src={(wide ? WIDE : PHONE).video} poster={(wide ? WIDE : PHONE).poster}
                            autoPlay muted loop playsInline preload="metadata"
                            aria-label="Recall Lab: a round is played, replayed from its record, verified, then tampered with and caught"
                            className="absolute inset-0 w-full h-full object-cover" />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/25 transition-colors">
                        <button type="button" data-track="recall-lab-play" onClick={() => setOpen(true)}
                            className="inline-flex items-center gap-2 min-h-12 px-6 py-2.5 bg-vellum text-ink text-lg font-semibold hover:bg-lapis hover:text-vellum transition-colors">
                            Play it <span className="font-normal italic">(15 MB)</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-4">
                <Beats items={STEPS} active={wide === null ? null : active} label="What the loop shows" onPick={seek} />
            </div>
            {open && <Overlay onClose={() => setOpen(false)} />}
        </div>
    );
}
