import { Section, textLink } from "./ui";

// Open-source tools and personal projects only. Nothing made for an employer goes here.
const ITEMS = [
    { name: "WebGL games portal", what: "Six Unity WebGL games behind a Solana wallet sign-in, with a Firebase leaderboard. Retired; source public.", tech: "Next.js, Unity WebGL", href: "https://github.com/agolho/webgl-games-portal", cta: "Source" },
    { name: "Word Tiles", what: "Unity word puzzle with mahjong-style tile blocking, undo and scoring.", tech: "Unity, C#", href: "https://github.com/agolho/word-tiles-unity", cta: "Source" },
    { name: "ClaudeBeacon", what: "Makes sure you notice when Claude Code is waiting on your permission.", tech: "Python", href: "https://github.com/agolho/ClaudeBeacon", cta: "Source" },
    { name: "ETM", what: "Multiplayer truck company manager in the browser, played on a real road map. Designed, directed and tested by me, built with Claude Code.", tech: "TypeScript, React, three.js", href: "https://etm.agolho.workers.dev", cta: "Play" },
    { name: "Free-Tuner", what: "An instrument tuner with real-time pitch detection. No ads, no bloat.", tech: "React, Web Audio", href: "https://free-tuner.vercel.app", cta: "Open" },
];

export default function SideProjects() {
    return (
        <Section id="side-projects" title="Side projects" seed={1545} lede="Small tools and games I make for myself. When I'm away from the keyboard I build furniture and bake bread.">
            <ul className="border-t border-ink">
                {ITEMS.map((i) => (
                    <li key={i.name} className="border-b border-ink/25 py-5 grid md:grid-cols-[15rem_minmax(0,1fr)_11rem_4rem] gap-x-6 gap-y-1 items-baseline">
                        <h3 className="text-2xl font-semibold leading-tight">{i.name}</h3>
                        <p>{i.what}</p>
                        <p className="italic text-faded">{i.tech}</p>
                        <a href={i.href} target="_blank" rel="noopener noreferrer" aria-label={`${i.cta}: ${i.name}`} className={`${textLink} md:text-right`}>{i.cta}</a>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
