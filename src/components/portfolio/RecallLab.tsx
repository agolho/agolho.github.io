"use client";

import { useState } from "react";

// Recall Lab: the public demo of the recall pattern. Original game, code, maths and art.
// The Unity web build lives in public/recall-lab/ (about 7 MB); it loads only when the visitor presses play.
const BUILD = "/recall-lab/index.html";
const REPO = "https://github.com/agolho/recall-lab";
const REPO_LIVE = false;   // flip when the public repo exists

const FEATURES = [
    { k: "Base game", v: "5×3 reels, 20 paylines, wilds and scatters, with spinning reels and win presentation" },
    { k: "Features", v: "Cascades, expanding wilds that affect neighbouring symbols, free spins with retrigger, hold-and-spin" },
    { k: "Recall mode", v: "Round history; any round replays exactly, with an info panel and play, pause, step and speed controls" },
    { k: "Integrity", v: "Every round stored as an event list, chained by hash. Verify re-runs the engine and checks the replay" },
    { k: "Proof", v: "Engine unit tests, 100,000 rounds replayed with zero mismatches, and 96.17% RTP over 100M simulated rounds" },
];

const FLOW = [
    { t: "Engine", s: "pure C#, seeded RNG" },
    { t: "Round record", s: "events + hash chain" },
    { t: "Live · Recall · Verify", s: "three readers, one record" },
];

function Player() {
    const [on, setOn] = useState(false);
    return (
        <div className="mb-8">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-yellow-500/30 bg-black">
                {on ? (
                    <iframe src={BUILD} title="Recall Lab, playable" className="absolute inset-0 w-full h-full" allow="fullscreen" />
                ) : (
                    <button onClick={() => setOn(true)} className="group absolute inset-0 w-full h-full" aria-label="Load and play Recall Lab">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/recall-lab/poster.jpg" alt="Recall Lab in recall mode: round history, round data, events and replay controls beside the reels"
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity" />
                        <span className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-black font-bold shadow-lg group-hover:brightness-110">
                            ▶ Play Recall Lab <span className="font-normal opacity-70 text-sm">· 7 MB</span>
                        </span>
                    </button>
                )}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="text-slate-400">Spin a few times, then press <b className="text-slate-200">Recall</b>: pick a round, step through it, Verify it, then try Tamper.</span>
                <a href={BUILD} target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:underline">Open full screen ↗</a>
                {REPO_LIVE ? (
                    <a href={REPO} target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:underline">Source on GitHub ↗</a>
                ) : (
                    <span className="text-slate-500 cursor-default" title="The public repository is being prepared">Source on GitHub · coming soon</span>
                )}
            </div>
        </div>
    );
}

export default function RecallLab() {
    return (
        <div className="liquid-glass p-6 md:p-8 relative overflow-hidden">
            <Player />

            <ol className="flex flex-col md:flex-row items-stretch gap-3 mb-8" aria-label="How Recall Lab works">
                {FLOW.map((f, i) => (
                    <li key={f.t} className="flex-1 flex items-center gap-3">
                        <div className="flex-1 rounded-lg border border-yellow-500/30 bg-black/40 px-4 py-3 text-center">
                            <div className="font-serif font-bold text-slate-100">{f.t}</div>
                            <div className="font-mono text-[11px] text-slate-400 mt-0.5">{f.s}</div>
                        </div>
                        {i < FLOW.length - 1 && <span className="text-yellow-500 hidden md:block" aria-hidden="true">→</span>}
                    </li>
                ))}
            </ol>

            <dl className="grid sm:grid-cols-2 gap-4">
                {FEATURES.map((f) => (
                    <div key={f.k} className="bg-black/30 border border-white/10 rounded-lg p-4">
                        <dt className="font-mono text-xs uppercase tracking-widest text-yellow-500/80">{f.k}</dt>
                        <dd className="text-slate-300 text-sm mt-1 leading-relaxed">{f.v}</dd>
                    </div>
                ))}
            </dl>

            <p className="mt-6 text-slate-400 text-sm leading-relaxed">
                The engine produces the whole round as data first; live play and recall both just play that data back, so a
                replay can&apos;t drift from what the player saw. Built from scratch in Unity 6 with CC0 art from Kenney.
            </p>
        </div>
    );
}
