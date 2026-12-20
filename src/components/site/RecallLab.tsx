import { Card, Section } from "./ui";
const PLAY_HASH = "#play-recall"; // same hash RecallWindow listens for

// Recall Lab: the public demo of the recall pattern. Original game, code and maths; art generated with Google Gemini.
// The only player is the hero's RecallWindow; this section explains how it works.
const REPO = "https://github.com/agolho/recall-lab";
const REPO_LIVE = false; // flip when the public repo exists; until then no source link is shown

const PIPELINE = [
    { t: "Seed", s: "one number per round" },
    { t: "Engine", s: "pure C#, no Unity" },
    { t: "Event record", s: "every reel stop, win, feature" },
    { t: "Hash chain", s: "each round signs the last" },
    { t: "Replay", s: "the game reads the record" },
];

const EVIDENCE = [
    { v: "100,000", k: "replays, 0 mismatches" },
    { v: "96.17%", k: "RTP over 100M simulated rounds" },
    { v: "11", k: "automated tests (engine + recall regressions)" },
];

const FEATURES = [
    { k: "Base game", v: "5×3 reels, 20 paylines, wilds and scatters, with spinning reels and win presentation." },
    { k: "Features", v: "Cascades, expanding wilds that affect neighbouring symbols, free spins with retrigger, hold-and-spin." },
    { k: "Recall mode", v: "Round history. Any round replays exactly, with an info panel and play, pause, step and speed controls." },
    { k: "Integrity", v: "Verify re-runs the engine from the seed and checks the result against the stored record and hash." },
];

function Diagram() {
    return (
        <figure aria-label="How a Recall Lab round is recorded and replayed">
            <ol className="flex flex-col md:flex-row items-stretch gap-2 md:gap-0">
                {PIPELINE.map((p, i) => (
                    <li key={p.t} className="flex-1 flex flex-col md:flex-row items-center">
                        <Card className="w-full px-3 py-4 text-center">
                            <div className="font-bold">{p.t}</div>
                            <div className="font-mono text-[11px] text-slate-400 mt-0.5">{p.s}</div>
                        </Card>
                        {i < PIPELINE.length - 1 && (
                            <span className="text-slate-500 px-2 py-1 md:py-0" aria-hidden="true">
                                <span className="md:hidden">↓</span><span className="hidden md:inline">→</span>
                            </span>
                        )}
                    </li>
                ))}
            </ol>
            <div className="mt-3 rounded-2xl border border-dashed border-cyan-300/30 px-4 py-3 text-sm text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">Verify</span>
                <span>runs the engine again from the seed and compares the replay with the stored record and hash. One changed byte and it fails: try Tamper in the demo.</span>
            </div>
        </figure>
    );
}

export default function RecallLab() {
    return (
        <Section
            id="recall-lab"
            label="Featured · How it works"
            title="Recall Lab"
            aside="Unity 6 · C#"
            lede="An original video slot with a full recall mode. I built it in the open to show the engineering that regulated games need: the game is a pure function of its record, so a replay can't drift from what the player saw."
        >
            <Diagram />

            <dl className="mt-6 grid sm:grid-cols-3 gap-3">
                {EVIDENCE.map((e) => (
                    <Card key={e.v} className="p-5">
                        <dt className="sr-only">{e.k}</dt>
                        <dd>
                            <div className="text-2xl md:text-3xl font-black bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">{e.v}</div>
                            <div className="text-sm text-slate-400 mt-1 leading-snug">{e.k}</div>
                        </dd>
                    </Card>
                ))}
            </dl>

            <dl className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {FEATURES.map((f) => (
                    <Card key={f.k} className="p-5">
                        <dt className="font-mono text-xs uppercase tracking-widest text-cyan-300/80">{f.k}</dt>
                        <dd className="text-slate-300 text-sm mt-2 leading-relaxed">{f.v}</dd>
                    </Card>
                ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a href={PLAY_HASH} className="text-cyan-300 hover:underline">▶ Play it in the window above</a>
                {REPO_LIVE && (
                    <a href={REPO} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">Source on GitHub ↗</a>
                )}
                <span className="text-slate-500">Built from scratch in Unity 6. Symbol and background art generated with Google Gemini. No employer code or assets.</span>
            </div>
        </Section>
    );
}
