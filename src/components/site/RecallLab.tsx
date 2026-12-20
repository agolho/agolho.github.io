import { Card } from "./ui";

// Recall Lab: the public proof for the Dreidel recall work. Original game, code and maths; art generated with
// Google Gemini. The player is the hero window; Play here opens the same overlay through #play-recall.
const REPO = "https://github.com/agolho/recall-lab";
const REPO_LIVE = false; // flip when the public repo exists; until then no source link is shown

const PIPELINE = [
    { t: "Seed", s: "one per round" },
    { t: "Engine", s: "pure C#" },
    { t: "Event record", s: "every stop, win, feature" },
    { t: "Hash chain", s: "each round signs the last" },
    { t: "Replay", s: "the game reads the record" },
];

const PROOF = [
    { v: "100,000", k: "replays, 0 mismatches" },
    { v: "96.17%", k: "RTP over 100M simulated rounds" },
    { v: "Unit-tested", k: "engine, 11 automated tests" },
];

export default function RecallLab() {
    return (
        <Card className="p-6 md:p-8 border-cyan-300/25 bg-cyan-300/[0.03] scroll-mt-20" >
            <article id="recall-lab" aria-labelledby="case-recall-lab" className="scroll-mt-24">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                        <p className="font-mono text-xs uppercase tracking-widest text-cyan-300/80">Public proof · Unity 6 · C#</p>
                        <h3 id="case-recall-lab" className="mt-2 text-2xl md:text-3xl font-black tracking-tight">Recall Lab</h3>
                        <p className="mt-3 text-slate-300 leading-relaxed">
                            I can&apos;t show employer code, so I rebuilt the idea in the open: an original video slot whose every
                            round is stored as a record and replayed from it, so a replay can&apos;t drift from what the player saw.
                        </p>
                    </div>
                    <a href="#play-recall" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-bold hover:bg-cyan-200 transition-colors">
                        ▶ Play <span className="font-normal opacity-60 text-sm">· 15 MB</span>
                    </a>
                </div>

                <ol className="mt-6 flex flex-col md:flex-row items-stretch" aria-label="How a round is recorded and replayed">
                    {PIPELINE.map((p, i) => (
                        <li key={p.t} className="flex-1 flex flex-col md:flex-row items-center">
                            <div className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-3 text-center">
                                <div className="font-bold text-sm">{p.t}</div>
                                <div className="font-mono text-[11px] text-slate-400 mt-0.5">{p.s}</div>
                            </div>
                            {i < PIPELINE.length - 1 && (
                                <span className="text-slate-500 px-1.5 py-0.5" aria-hidden="true">
                                    <span className="md:hidden">↓</span><span className="hidden md:inline">→</span>
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
                <p className="mt-3 text-sm text-slate-400">
                    <span className="font-mono text-xs uppercase tracking-widest text-cyan-300 mr-2">Verify</span>
                    re-runs the engine from the seed and checks the replay against the stored record and hash. Tamper with one byte and it fails.
                </p>

                <dl className="mt-6 grid sm:grid-cols-3 gap-3">
                    {PROOF.map((p) => (
                        <div key={p.v} className="rounded-xl border border-white/10 p-4">
                            <dt className="sr-only">{p.k}</dt>
                            <dd>
                                <div className="text-2xl font-black bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">{p.v}</div>
                                <div className="text-sm text-slate-400 mt-0.5 leading-snug">{p.k}</div>
                            </dd>
                        </div>
                    ))}
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    {REPO_LIVE && (
                        <a href={REPO} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-300 hover:underline">Source on GitHub ↗</a>
                    )}
                    <span className="text-slate-500">Built from scratch. Symbol and background art generated with Google Gemini. No employer code or assets.</span>
                </div>
            </article>
        </Card>
    );
}
