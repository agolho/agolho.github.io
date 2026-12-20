import { Section } from "./ui";

// Open-source tools and personal projects only. Nothing made for an employer goes here.
const ITEMS = [
    { name: "Word Tiles", what: "Unity word puzzle with mahjong-style tile blocking, undo and scoring.", tech: "Unity · C#", href: "https://github.com/agolho/word-tiles-unity", cta: "Source" },
    { name: "ClaudeBeacon", what: "Makes sure you notice when Claude Code is waiting on your permission.", tech: "Python", href: "https://github.com/agolho/ClaudeBeacon", cta: "Source" },
    { name: "Nexus Legacy helper", what: "Firefox extension that simulates a colony economy to suggest the best next build.", tech: "JavaScript", href: "https://github.com/agolho/NexusLegacyFirefoxExtension", cta: "Source" },
    { name: "Free-Tuner", what: "An instrument tuner with real-time pitch detection. No ads, no bloat.", tech: "React · Web Audio", href: "https://free-tuner.vercel.app", cta: "Open" },
    { name: "Shokupan Calculator", what: "Baker's-maths dough calculator for any loaf pan. I bake Japanese milk bread.", tech: "TypeScript", href: "https://agolho.github.io/ShokupanCalculator/", cta: "Open" },
    { name: "Lignin", what: "Game-jam prototype that was featured in itch.io's popular feeds.", tech: "Game jam", href: "https://lightwhite.itch.io/lignin", cta: "Play" },
];

export default function SideProjects() {
    return (
        <Section id="side-projects" label="Off the clock" title="Side projects" lede="Small tools and games I make for myself. When I'm away from the keyboard I build furniture and bake bread.">
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ITEMS.map((i) => (
                    <li key={i.name}>
                        <a href={i.href} target="_blank" rel="noopener noreferrer"
                            className="group h-full flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/30 hover:-translate-y-1 transition-all">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">{i.tech}</span>
                            <span className="text-lg font-bold">{i.name}</span>
                            <span className="text-sm text-slate-400 leading-relaxed flex-1">{i.what}</span>
                            <span className="text-sm font-semibold text-cyan-300 group-hover:underline">{i.cta} ↗</span>
                        </a>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
