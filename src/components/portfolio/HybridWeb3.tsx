type Project = {
    name: string;
    when: string;
    kind: string;
    body: string;
    tags: string[];
    links?: { label: string; href: string }[];
};

const PROJECTS: Project[] = [
    {
        name: "PowerCat 2",
        when: "Sep – Dec 2023 · On Off Games",
        kind: "Hybrid-casual action",
        body: "A bigger hybrid-casual game with unlockable areas, boss fights and friendly AI agents that fight alongside the player. I built the agent behaviour and the fight and area-unlock systems, and restructured the gameplay code as the game grew.",
        tags: ["Unity", "C#", "AI agents", "Addressables"],
    },
    {
        name: "NFT-gated games portal",
        when: "Apr – Jun 2024 · now retired",
        kind: "Web3 · WebGL",
        body: "A Next.js site where a Solana wallet sign-in checks NFT ownership and unlocks six Unity WebGL games, with a live leaderboard and server-status board backed by Firebase. The site has been retired; the source is public.",
        tags: ["Next.js", "Solana wallet adapter", "Unity WebGL", "Firebase"],
        links: [{ label: "Source", href: "https://github.com/agolho/webgl-games-portal" }],
    },
];

export default function HybridWeb3() {
    return (
        <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
                <article key={p.name} className="liquid-glass p-6 flex flex-col">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">{p.when}</p>
                    <h3 className="text-2xl font-serif font-bold text-slate-100 mt-1">{p.name}</h3>
                    <p className="text-gold font-serif italic">{p.kind}</p>
                    <p className="text-slate-300 leading-relaxed mt-3 flex-1">{p.body}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                        {p.tags.map((t) => (
                            <span key={t} className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded border border-yellow-500/20 text-yellow-500/80 bg-yellow-500/5">{t}</span>
                        ))}
                    </div>
                    {p.links && (
                        <div className="flex gap-4 mt-4">
                            {p.links.map((l) => (
                                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-yellow-300 hover:underline">{l.label} →</a>
                            ))}
                        </div>
                    )}
                </article>
            ))}
        </div>
    );
}
