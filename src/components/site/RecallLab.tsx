"use client";

import { useState } from "react";
import { Card, Section } from "./ui";

// Recall Lab: the public demo of the recall pattern. Original game, code and maths; art generated with Google Gemini.
// The Unity web build lives in public/recall-lab/ (about 15 MB); it loads only when the visitor presses play.
const BUILD = "/recall-lab/index.html";
const REPO = "https://github.com/agolho/recall-lab";
const REPO_LIVE = false; // flip when the public repo exists; until then no source link is shown

const FLOW = [
    { t: "Engine", s: "pure C#, seeded RNG" },
    { t: "Round record", s: "events + hash chain" },
    { t: "Live · Recall · Verify", s: "three readers, one record" },
];

const PROOF = [
    { v: "100,000", k: "rounds replayed with zero mismatches" },
    { v: "96.17%", k: "RTP over 100M simulated rounds" },
    { v: "Unit-tested", k: "engine, separate from Unity" },
];

const FEATURES = [
    { k: "Base game", v: "5×3 reels, 20 paylines, wilds and scatters, with spinning reels and win presentation." },
    { k: "Features", v: "Cascades, expanding wilds that affect neighbouring symbols, free spins with retrigger, hold-and-spin." },
    { k: "Recall mode", v: "Round history. Any round replays exactly, with an info panel and play, pause, step and speed controls." },
    { k: "Integrity", v: "Every round is stored as an event list, chained by hash. Verify re-runs the engine and checks the replay." },
];

function Player() {
    const [on, setOn] = useState(false);
    return (
        <div>
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/15 bg-black shadow-[0_30px_80px_-30px_rgba(34,211,238,0.35)]">
                {on ? (
                    <iframe src={BUILD} title="Recall Lab, playable" className="absolute inset-0 w-full h-full" allow="fullscreen" />
                ) : (
                    <button onClick={() => setOn(true)} className="group absolute inset-0 w-full h-full flex items-center justify-center" aria-label="Load and play Recall Lab">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/recall-lab/poster.jpg" alt="Recall Lab in recall mode: round history, round data, events and replay controls beside the reels"
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity" />
                        <span className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold shadow-lg group-hover:bg-cyan-200 transition-colors">
                            ▶ Play Recall Lab <span className="font-normal opacity-60 text-sm">· 15 MB</span>
                        </span>
                    </button>
                )}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="text-slate-400">
                    Spin a few times, then press <b className="text-slate-200">Recall</b>: pick a round, step through it, Verify it, then try Tamper.
                </span>
                <a href={BUILD} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">Open full screen ↗</a>
                {REPO_LIVE && (
                    <a href={REPO} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">Source on GitHub ↗</a>
                )}
            </div>
        </div>
    );
}

export default function RecallLab() {
    return (
        <Section
            id="recall-lab"
            label="Featured · playable"
            title="Recall Lab"
            aside="Unity 6 · C#"
            lede="An original video slot with a full recall mode. I built it in the open to show the engineering that regulated games need: the game is a pure function of its record, so a replay can't drift from what the player saw."
        >
            <Player />

            <ol className="mt-10 flex flex-col md:flex-row items-stretch gap-3" aria-label="How Recall Lab works">
                {FLOW.map((f, i) => (
                    <li key={f.t} className="flex-1 flex items-center gap-3">
                        <Card className="flex-1 px-4 py-4 text-center">
                            <div className="font-bold">{f.t}</div>
                            <div className="font-mono text-[11px] text-slate-400 mt-0.5">{f.s}</div>
                        </Card>
                        {i < FLOW.length - 1 && <span className="text-slate-500 hidden md:block" aria-hidden="true">→</span>}
                    </li>
                ))}
            </ol>

            <div className="mt-6 grid md:grid-cols-[1fr_1.4fr] gap-6">
                <dl className="grid sm:grid-cols-3 md:grid-cols-1 gap-3">
                    {PROOF.map((p) => (
                        <Card key={p.v} className="p-4">
                            <dt className="sr-only">{p.k}</dt>
                            <dd>
                                <div className="text-xl md:text-2xl font-black bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">{p.v}</div>
                                <div className="text-xs md:text-sm text-slate-400 mt-1 leading-snug">{p.k}</div>
                            </dd>
                        </Card>
                    ))}
                </dl>
                <dl className="grid sm:grid-cols-2 gap-3">
                    {FEATURES.map((f) => (
                        <Card key={f.k} className="p-5">
                            <dt className="font-mono text-xs uppercase tracking-widest text-cyan-300/80">{f.k}</dt>
                            <dd className="text-slate-300 text-sm mt-2 leading-relaxed">{f.v}</dd>
                        </Card>
                    ))}
                </dl>
            </div>
            <p className="mt-6 text-sm text-slate-500">Built from scratch in Unity 6. Symbol and background art generated with Google Gemini. No employer code or assets.</p>
        </Section>
    );
}
