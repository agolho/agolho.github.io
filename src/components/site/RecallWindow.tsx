"use client";

import { useEffect, useRef, useState } from "react";

// The hero's wide Recall Lab window: a 16:9 loop, edge to edge in a thin-bordered frame, with the four
// beats underneath. The active beat follows video.currentTime.
// Until the wide loop exists, VIDEO is null and the window shows the 16:9 poster only.
const VIDEO: string | null = null; // "/recall-lab/recall-wide.mp4"
const POSTER = "/recall-lab/poster.jpg"; // swap for "/recall-lab/recall-wide.jpg" with the video

// `at` = second in the loop where each beat starts. Placeholders until the recording's timestamps arrive.
const STEPS = [
    { n: 1, label: "Play", at: 0 },
    { n: 2, label: "Replay from the record", at: 10 },
    { n: 3, label: "Verify the hash chain", at: 20 },
    { n: 4, label: "Tamper → chain breaks", at: 30 },
];

export default function RecallWindow() {
    const ref = useRef<HTMLVideoElement>(null);
    const [active, setActive] = useState<number | null>(null);

    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        const onTime = () => {
            let cur = STEPS[0].n;
            for (const s of STEPS) if (v.currentTime >= s.at) cur = s.n;
            setActive(cur);
        };
        v.addEventListener("timeupdate", onTime);
        return () => v.removeEventListener("timeupdate", onTime);
    }, []);

    return (
        <a href="#recall-lab" aria-label="Go to Recall Lab" className="group block">
            <div className="rounded-xl border border-white/15 bg-[#0d0d14] overflow-hidden shadow-[0_40px_100px_-40px_rgba(34,211,238,0.45)] group-hover:border-white/30 transition-colors">
                <div className="flex items-center gap-1.5 px-3 h-8 border-b border-white/10" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 font-mono text-[11px] text-slate-400">Recall Lab: replay any past round</span>
                </div>
                <div className="relative aspect-video bg-black">
                    {VIDEO ? (
                        <video ref={ref} src={VIDEO} poster={POSTER} autoPlay muted loop playsInline preload="metadata"
                            aria-label="Recall Lab: a round is played, replayed from its record, verified, then tampered with and caught"
                            className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={POSTER} width={1920} height={1080}
                            alt="Recall Lab in recall mode: round history, round data with seed and hash, events and replay controls beside the reels"
                            className="absolute inset-0 w-full h-full object-cover" />
                    )}
                </div>
            </div>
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
            <p className="mt-3 font-mono text-xs text-slate-500">
                Every round replays exactly from its record. <span className="text-cyan-300 group-hover:underline">Play it ↓</span>
            </p>
        </a>
    );
}
