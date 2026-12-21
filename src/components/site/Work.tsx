import { Card, GitHubPill, Section, Tags, pillSmPrimary } from "./ui";
import RecallLab from "./RecallLab";

type Case = {
    id: string;
    when: string;
    title: string;
    problem: string;
    role: string;
    tools: string;
    outcome: string;
    tags: string[];
    note?: string;
    link?: { label: string; href: string };
    repo?: string;
};

// Written in Problem, Role, Tools, Outcome form. Dreidel game titles stay out (NDA).
const CASES: Case[] = [
    {
        id: "recall",
        when: "2024 – now · Dreidel Interactive",
        title: "Game recall for regulated slots",
        problem:
            "Dreidel builds its slot cabinets, hardware and software in house, and the trade press calls it Mexico's leading land-based slot machine provider; many of its titles are also licensed in the USA. Regulated real-money slots must let operators and regulators review any past round exactly as it happened. The old recall was static screens of text and simple slot diagrams, so it was hard to tell what had happened once bonuses and features were involved.",
        role: "Designed and built a new recall from scratch. I'm the only person at the studio who owns recall and audit.",
        tools:
            "Unity and C#. A layer on top of the live game that reuses the game's own prefabs through overrides, so each new title plugs in with only game-specific fits. It replays from stored round data instead of fresh random numbers.",
        outcome:
            "The round itself replays: reels spin, bonuses trigger and features switch on in the same order, with the same effects on neighbouring symbols, beside an information panel and playback controls. Recall went from static info screens to a game within the game. It covers 25+ titles, and every one passed lab certification (BMM Labs or Mexican floor testing). My engine upgrade and audit refactor cut bugs sharply and made the build-to-certification process more than 50% more efficient.",
        note: "Recall is built inside the normal development cycle, not bolted on afterwards, at a pace of about 3 new games every 2 months. Alongside it I build the testing and validation tools the team uses before games go to the test lab. My first game at Dreidel, built end to end, became one of the studio's best sellers of 2024.",
        tags: ["Unity", "C#", "Deterministic replay", "Regulated gaming", "Editor tooling"],
    },
    {
        id: "tooling",
        when: "Open source · .NET 10 · Blazor",
        title: "CaseForge: test cases for slot maths",
        problem:
            "Before a slot goes to the test lab, QA forces exact outcomes to check the maths: stop the reels here, trigger the bonus, award 12 free spins. Writing those cases by hand in XML is slow and error-prone, and a hand-built form breaks every time the maths team adds a field.",
        role: "Built it on my own, as an open-source version of the pre-lab testing tools I build day to day. No employer games, maths or data.",
        tools:
            "C# on .NET 10 with Blazor Server. Reflection builds the edit form from whatever test-case type the DLL defines; Mono.Cecil patches missing constructors in memory so the types serialise; a validator flags bad grids and values before a run. 27 xUnit tests in CI.",
        outcome:
            "Point it at any compiled maths DLL and it builds the form, saves and loads cases as XML, and runs them through the DLL's own code. The DLL never references CaseForge, and the form stays in sync with it automatically.",
        tags: ["C#", ".NET 10", "Blazor", "Reflection", "Mono.Cecil", "xUnit"],
        repo: "https://github.com/agolho/CaseForge",
    },
];

// The technical article that goes with Recall Lab. It names no employer.
function Writing() {
    return (
        <Card className="p-6 md:p-8">
            <article id="writing" aria-labelledby="case-writing" className="scroll-mt-24 flex flex-wrap items-center justify-between gap-6">
                <div className="max-w-2xl">
                    <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Writing · DEV Community · December 2026</p>
                    <h3 id="case-writing" className="mt-2 text-2xl md:text-3xl font-black tracking-tight">Game recall is a data problem, not a video problem</h3>
                    <p className="mt-3 text-slate-300 leading-relaxed">
                        Why a recall should replay the round from its stored record instead of recording the screen, how to prove
                        the replay can&apos;t drift, and what a production recall adds on top: the companion article to Recall Lab.
                    </p>
                </div>
                <a href={ARTICLE} target="_blank" rel="noopener noreferrer" className={pillSmPrimary}>Read the article ↗</a>
            </article>
        </Card>
    );
}

const ARTICLE = "https://dev.to/agolho/game-recall-is-a-data-problem-not-a-video-problem-2oke";

const ROWS: { k: keyof Pick<Case, "problem" | "role" | "tools" | "outcome">; label: string }[] = [
    { k: "problem", label: "Problem" },
    { k: "role", label: "My role" },
    { k: "tools", label: "How" },
    { k: "outcome", label: "Outcome" },
];

export default function Work() {
    return (
        <Section id="work" label="Selected work" title="What I've built" aside="Recall, audit and test tooling">
            <div className="space-y-6">
                {CASES.map((c) => (
                    <div key={c.id} id={c.id} className="space-y-6 scroll-mt-24">
                    <Card className="p-6 md:p-8">
                        <article aria-labelledby={`case-${c.id}`}>
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-slate-500">{c.when}</p>
                                    <h3 id={`case-${c.id}`} className="mt-2 text-2xl md:text-3xl font-black tracking-tight">{c.title}</h3>
                                </div>
                                {c.repo && (
                                    <div className="flex flex-wrap gap-2">
                                        <GitHubPill href={c.repo} />
                                    </div>
                                )}
                            </div>
                            <dl className="mt-6 grid md:grid-cols-2 gap-x-10 gap-y-5">
                                {ROWS.map((r) => (
                                    <div key={r.k}>
                                        <dt className="font-mono text-xs uppercase tracking-widest text-cyan-300/80">{r.label}</dt>
                                        <dd className="mt-1.5 text-slate-300 leading-relaxed">{c[r.k]}</dd>
                                    </div>
                                ))}
                            </dl>
                            {c.note && <p className="mt-5 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-5">{c.note}</p>}
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                <Tags items={c.tags} />
                                {c.link && (
                                    <a
                                        href={c.link.href}
                                        {...(c.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        className="text-sm font-semibold text-cyan-300 hover:underline"
                                    >
                                        {c.link.label}
                                    </a>
                                )}
                            </div>
                        </article>
                    </Card>
                    {c.id === "recall" && <RecallLab />}
                    </div>
                ))}
                <Writing />
            </div>
        </Section>
    );
}
