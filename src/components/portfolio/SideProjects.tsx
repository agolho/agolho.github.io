// Open-source tools and personal projects only. Nothing made for an employer goes here.

const ITEMS = [
    { name: "ClaudeBeacon", what: "Makes sure you notice when Claude Code is waiting on your permission.", tech: "Python", href: "https://github.com/agolho/ClaudeBeacon", cta: "Source" },
    { name: "Nexus Legacy helper", what: "Firefox extension that simulates a colony economy to suggest the best next build.", tech: "JavaScript", href: "https://github.com/agolho/NexusLegacyFirefoxExtension", cta: "Source" },
    { name: "Word Tiles", what: "Unity word puzzle with mahjong-style tile blocking, undo and scoring.", tech: "Unity · C#", href: "https://github.com/agolho/word-tiles-unity", cta: "Source" },
    { name: "Shokupan Calculator", what: "Baker's-maths dough calculator for any loaf pan. I bake Japanese milk bread.", tech: "TypeScript", href: "https://agolho.github.io/ShokupanCalculator/", cta: "Open" },
    { name: "Free-Tuner", what: "An instrument tuner with real-time pitch detection. No ads, no bloat.", tech: "React · Web Audio", href: "https://free-tuner.vercel.app", cta: "Open" },
    { name: "Lignin", what: "Game prototype that got featured in itch.io's popular feeds.", tech: "Game jam", href: "https://lightwhite.itch.io/lignin", cta: "Play" },
];

export default function SideProjects() {
    return (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ITEMS.map((i) => (
                <li key={i.name}>
                    <a href={i.href} target="_blank" rel="noopener noreferrer" className="h-full liquid-glass p-5 flex flex-col group hover:border-gold transition-colors">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{i.tech}</span>
                        <span className="text-lg font-serif font-bold text-slate-100 group-hover:text-gold transition-colors mt-1">{i.name}</span>
                        <span className="text-sm text-slate-400 leading-relaxed mt-1 flex-1">{i.what}</span>
                        <span className="text-sm text-yellow-300 mt-3">{i.cta} →</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
