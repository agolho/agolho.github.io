import Beats, { type Beat } from "./Beats";
import { GitHubLink, primaryOnLapis, secondaryOnLapis } from "./ui";

// Recall Lab: the public proof for the Dreidel recall work. Original game, code and maths; art generated with
// Google Gemini. The player is the hero window; Play here opens the same overlay through #play-recall.
const REPO = "https://github.com/agolho/recall-lab";
const REPO_LIVE = true; // public repo: github.com/agolho/recall-lab

// Replay lands on the seed's own note: the last step gives back the first.
const PIPELINE: Beat[] = [
    { title: "Seed", sub: "one per round", step: 1, kind: "semibreve" },
    { title: "Engine", sub: "pure C#", step: 3, kind: "minim" },
    { title: "Event record", sub: "every stop, win, feature", step: 6, kind: "minim" },
    { title: "Hash chain", sub: "each round signs the last", step: 4, kind: "minim" },
    { title: "Replay", sub: "the game reads the record", step: 1, kind: "semibreve" },
];

const PROOF = [
    { v: "100,000", k: "replays, 0 mismatches" },
    { v: "96.17%", k: "RTP over 100M simulated rounds" },
    { v: "Unit-tested", k: "engine, 11 automated tests" },
];

export default function RecallLab() {
    return (
        <article id="recall-lab" aria-labelledby="case-recall-lab" className="scroll-mt-14 relative left-1/2 w-screen -translate-x-1/2 bg-lapis text-vellum">
            <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div className="max-w-2xl">
                        <p className="italic text-lg">Public proof, Unity 6 and C#</p>
                        <h3 id="case-recall-lab" className="mt-1 text-4xl md:text-6xl font-medium tracking-tight leading-none">Recall Lab</h3>
                        <p className="mt-5 text-xl leading-relaxed">
                            I can&apos;t show employer code, so I rebuilt the idea in the open: an original video slot whose every
                            round is stored as a record and replayed from it, so a replay can&apos;t drift from what the player saw.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#play-recall" data-track="recall-lab-play" className={primaryOnLapis}>
                            Play <span className="font-normal italic">(15 MB)</span>
                        </a>
                        {REPO_LIVE && <GitHubLink href={REPO} className={secondaryOnLapis} />}
                    </div>
                </div>

                <div className="mt-10">
                    <Beats items={PIPELINE} label="How a round is recorded and replayed" onLapis />
                </div>
                <p className="mt-6 max-w-3xl leading-relaxed">
                    <em>Verify</em> re-runs the engine from the seed and checks the replay against the stored record and hash. Tamper with one byte and it fails.
                </p>

                <dl className="mt-12 grid sm:grid-cols-3 gap-8">
                    {PROOF.map((p) => (
                        <div key={p.v}>
                            <dt className="sr-only">{p.k}</dt>
                            <dd>
                                <div className="text-4xl md:text-5xl font-medium tracking-tight">{p.v}</div>
                                <div className="mt-1 italic">{p.k}</div>
                            </dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-10 text-base text-vellum/85">Built from scratch. Symbol and background art generated with Google Gemini. No employer code or assets.</p>
            </div>
        </article>
    );
}
