"use client";

import { useEffect, useRef, useState } from "react";

// The one Recall Lab player on the page, in the hero: a 16:9 window that loops the wide video with the four
// beats underneath (the active beat follows video.currentTime), and swaps to the live WebGL build in the same
// window when the visitor presses Play. Any link to #play-recall (the hero button, the write-up) starts it too.
const VIDEO = "/recall-lab/recall-wide.mp4";
const POSTER = "/recall-lab/recall-wide.jpg";
const BUILD = "/recall-lab/index.html"; // Unity web build, about 15 MB; loads only on Play
export const PLAY_HASH = "#play-recall";

// `at` = second in the 29.6 s loop where each beat starts (from the recording).
const STEPS = [
    { n: 1, label: "Play", at: 0.4 },
    { n: 2, label: "Replay from the record", at: 11.4 },
    { n: 3, label: "Verify the hash chain", at: 20.9 },
    { n: 4, label: "Tamper → chain breaks", at: 24.2 },
];

export default function RecallWindow() {
    const ref = useRef<HTMLVideoElement>(null);
    const box = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState<number | null>(null);
    const [live, setLive] = useState(false);

    // Follow the loop with the step chips.
    useEffect(() => {
        const v = ref.current;
        if (!v || live) return;
        const onTime = () => {
            let cur = STEPS[0].n;
            for (const s of STEPS) if (v.currentTime >= s.at) cur = s.n;
            setActive(cur);
        };
        v.addEventListener("timeupdate", onTime);
        return () => v.removeEventListener("timeupdate", onTime);
    }, [live]);

    // #play-recall anywhere on the page starts the live build here.
    useEffect(() => {
        const start = () => {
            if (window.location.hash !== PLAY_HASH) return;
            setLive(true);
            box.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            history.replaceState(null, "", window.location.pathname);
        };
        start();
        window.addEventListener("hashchange", start);
        return () => window.removeEventListener("hashchange", start);
    }, []);

    return (
        <div id="recall-player" ref={box} className="scroll-mt-20">
            <div className="rounded-xl border border-white/15 bg-[#0d0d14] overflow-hidden shadow-[0_40px_100px_-40px_rgba(34,211,238,0.45)]">
                <div className="flex items-center gap-1.5 px-3 h-9 border-b border-white/10">
                    <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 font-mono text-[11px] text-slate-400 truncate">
                        Recall Lab: {live ? "live build" : "replay any past round"}
                    </span>
                    {live && (
                        <span className="ml-auto flex items-center gap-4 font-mono text-[11px] shrink-0">
                            <button type="button" onClick={() => setLive(false)} className="text-slate-400 hover:text-white">← Back to video</button>
                            <a href={BUILD} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">Full screen ↗</a>
                        </span>
                    )}
                </div>
                <div className="relative aspect-video bg-black">
                    {live ? (
                        <iframe src={BUILD} title="Recall Lab, playable" className="absolute inset-0 w-full h-full" allow="fullscreen" />
                    ) : (
                        <>
                            <video ref={ref} src={VIDEO} poster={POSTER} autoPlay muted loop playsInline preload="metadata"
                                aria-label="Recall Lab: a round is played, replayed from its record, verified, then tampered with and caught"
                                className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/25 transition-colors">
                                <button type="button" onClick={() => setLive(true)}
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold shadow-[0_10px_40px_rgba(0,0,0,0.6)] hover:bg-cyan-200 transition-colors">
                                    ▶ Play it live <span className="font-normal opacity-60 text-sm">· 15 MB</span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
            {live ? (
                <p className="mt-4 text-sm text-slate-400">
                    Spin a few times, then press <b className="text-slate-200">Recall</b>: pick a round, step through it, <b className="text-slate-200">Verify</b> it, then try <b className="text-slate-200">Tamper</b>.
                </p>
            ) : (
                <ol className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2" aria-label="What the loop shows">
                    {STEPS.map((s) => {
                        const on = active === s.n;
                        return (
                            <li key={s.n}
                                className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors ${on ? "border-cyan-300/60 bg-cyan-300/10 text-white" : "border-white/10 text-slate-400"}`}>
                                <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs ${on ? "bg-cyan-300 text-black" : "bg-white/10 text-slate-300"}`}>{s.n}</span>
                                {s.label}
                            </li>
                        );
                    })}
                </ol>
            )}
        </div>
    );
}
