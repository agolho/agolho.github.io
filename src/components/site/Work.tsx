import Link from "next/link";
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
    play?: { href: string; size: string };
    repo?: string;
    reel?: boolean;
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
        id: "mobile",
        when: "2022 – 2024 · On Off Games",
        title: "100+ prototypes, 13 launches",
        problem: "A hyper- and hybrid-casual studio lives on shipping many small games quickly, testing them on real players, and keeping the winners stable and monetised.",
        role: "Game developer on hybrid-casual, puzzle and idle arcade games: over 100 prototypes, 20 iterated further, 10 soft launches and 3 global launches: Cube Tangle and Shooting Ducks, plus live-ops seasonal content and video ad creatives for Epic Hero. I led a small team of developers on Alphabet Rush as it grew into a hybrid-casual game, and was lead developer on a hybrid-casual action game.",
        tools:
            "Unity and C#, URP. Ad mediation with AppLovin MAX and Google Ads, analytics and attribution with GameAnalytics, Adjust and AppsFlyer, and native bridges in Swift and Kotlin/Java.",
        outcome:
            "Games delivered through Google Play Console and App Store Connect. On PowerCat 2, a larger hybrid-casual game, I built the friendly AI agents, the fight and area-unlock systems, and restructured the gameplay code as it grew.",
        tags: ["Unity", "C#", "iOS", "Android", "AppLovin MAX", "Addressables"],
        link: { label: "Open the showreel →", href: "/showreel" },
        play: { href: "/games-soup/play/index.html", size: "108 MB" },
        repo: "https://github.com/agolho/hypercasual-showreel",
        reel: true,
    },
    {
        id: "portal",
        when: "2024 · personal project, now retired",
        title: "WebGL games portal",
        problem: "Six Unity games needed one home on the web, open only to holders of a set of NFTs, with a shared leaderboard.",
        role: "Built the site, the wallet sign-in and ownership checks, and the Unity WebGL integration.",
        tools: "Next.js, Solana wallet adapter for sign-in and ownership checks, Unity WebGL builds embedded in the site, Firebase for the live leaderboard and server-status board.",
        outcome: "A live portal with six playable games and a shared leaderboard. The site has since been retired, and the source is public.",
        tags: ["Next.js", "TypeScript", "Unity WebGL", "Firebase", "Solana"],
        repo: "https://github.com/agolho/webgl-games-portal",
    },
];

// The six games in the showreel, in reel order (Games Soup, Assets/Editor/ReelSetup.cs).
const REEL = [
    { id: "alphabet", name: "Alphabet Rush" },
    { id: "guitar", name: "Guitar Hi Rush" },
    { id: "seesaw", name: "Seesaw Idle 3D" },
    { id: "toycar", name: "Toy Car Run" },
    { id: "medusa", name: "Medusa Action Master" },
    { id: "dragon", name: "Dragon Action Master" },
];

function Reel() {
    return (
        <Link href="/showreel" className="group mt-6 block" aria-label="Open the showreel: six of these games in one minute of live gameplay">
            <ul className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {REEL.map((p, i) => (
                    <li key={p.id} className="aspect-[9/14] overflow-hidden rounded-xl border border-white/10 bg-slate-900 group-hover:border-white/25 transition-colors">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/games-soup/posters/${p.id}.jpg`} alt={p.name} loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            style={{ transitionDelay: `${i * 30}ms` }} />
                    </li>
                ))}
            </ul>
            <p className="mt-3 text-sm text-slate-400">Showreel: six of these games cut into one minute of live gameplay, each one playable in the browser.</p>
        </Link>
    );
}

const ROWS: { k: keyof Pick<Case, "problem" | "role" | "tools" | "outcome">; label: string }[] = [
    { k: "problem", label: "Problem" },
    { k: "role", label: "My role" },
    { k: "tools", label: "How" },
    { k: "outcome", label: "Outcome" },
];

export default function Work() {
    return (
        <Section id="work" label="Selected work" title="What I've built" aside="Newest first">
            <div className="space-y-6">
                {CASES.map((c) => (
                    <div key={c.id} className="space-y-6">
                    <Card className="p-6 md:p-8">
                        <article aria-labelledby={`case-${c.id}`}>
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-slate-500">{c.when}</p>
                                    <h3 id={`case-${c.id}`} className="mt-2 text-2xl md:text-3xl font-black tracking-tight">{c.title}</h3>
                                </div>
                                {(c.play || c.repo) && (
                                    <div className="flex flex-wrap gap-2">
                                        {c.play && (
                                            <a href={c.play.href} target="_blank" rel="noopener noreferrer" className={pillSmPrimary}>
                                                ▶ Play <span className="font-normal opacity-60 text-sm">· {c.play.size}</span>
                                            </a>
                                        )}
                                        {c.repo && <GitHubPill href={c.repo} />}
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
                            {c.reel && <Reel />}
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
            </div>
        </Section>
    );
}
