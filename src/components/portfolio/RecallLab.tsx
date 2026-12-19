// Recall Lab: the public demo of the recall pattern, in progress. Original game, code, maths and art.

const FEATURES = [
    { k: "Base game", v: "5×3 reels, 20 paylines, wilds and scatters, with reel physics and win presentation" },
    { k: "Features", v: "Cascades, expanding wilds that affect neighbouring symbols, free spins with retrigger, hold-and-spin" },
    { k: "Recall mode", v: "Round history; any round replays exactly, with an info panel and play, pause, step and speed controls" },
    { k: "Integrity", v: "Every round stored as an event list, chained by hash. Verify re-runs the engine and checks the replay" },
    { k: "Proof", v: "Engine unit tests, a 100,000-round determinism test and a Monte Carlo RTP report" },
];

const FLOW = [
    { t: "Engine", s: "pure C#, seeded RNG" },
    { t: "Round record", s: "events + hash chain" },
    { t: "Live · Recall · Verify", s: "three readers, one record" },
];

export default function RecallLab() {
    return (
        <div className="liquid-glass p-6 md:p-8 relative overflow-hidden">
            <span className="absolute top-5 right-5 font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded border border-dashed border-yellow-500/60 text-yellow-400">
                In development
            </span>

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
                replay can&apos;t drift from what the player saw. Built from scratch with CC0 art. It will be playable here, with
                its source on GitHub.
            </p>
        </div>
    );
}
