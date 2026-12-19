// Written-only case study: no studio footage, code or game names (NDA).

const STEPS = [
    {
        k: "Context",
        v: "Regulated real-money slots must let operators and regulators review any past round exactly as it happened. That review is game recall, and a game can't be licensed without it.",
    },
    {
        k: "Before",
        v: "Recall was a set of static screens: text and simple slot diagrams. It was hard to tell what had actually happened in a round, especially once bonuses and features were involved.",
    },
    {
        k: "What I built",
        v: "A recall that replays the round itself. The reels spin, bonuses trigger, and features switch on in the same order with the same effects on neighbouring symbols. An information panel on the left shows the round data, with playback controls.",
    },
    {
        k: "How it's built",
        v: "A layer on top of the live game rather than a separate app: it reuses the game's own prefabs through overrides, so each new title plugs in with only game-specific fits.",
    },
    {
        k: "Why it's hard",
        v: "The replay must match the original exactly. It runs from stored round data instead of fresh random numbers, has to cover many games with different feature sets, and must hold up in a regulator's review.",
    },
    {
        k: "Tooling",
        v: "Alongside recall I build the testing and validation tools the team uses to check games before they go to the test lab.",
    },
    {
        k: "Result",
        v: "I designed and built it from scratch and I'm the only person who owns recall and audit across 25+ titles. Every title goes through BMM Labs testing; many are licensed for the USA and played in casinos across the country, and the studio also sells into Mexico.",
    },
];

export default function RecallCaseStudy() {
    return (
        <article className="liquid-glass p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4 mb-6">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-gold">Case study: game recall, rebuilt</h3>
                <span className="font-mono text-xs uppercase tracking-widest text-slate-500">60-second read</span>
            </div>

            <dl className="grid md:grid-cols-[10rem_1fr] gap-x-8 gap-y-5">
                {STEPS.map((s) => (
                    <div key={s.k} className="contents">
                        <dt className="font-mono text-xs uppercase tracking-widest text-yellow-500/80 pt-1">{s.k}</dt>
                        <dd className="text-slate-200 leading-relaxed">{s.v}</dd>
                    </div>
                ))}
            </dl>

            <p className="mt-8 pt-6 border-t border-white/10 text-slate-300 leading-relaxed">
                <span className="text-gold font-semibold">Before recall:</span> my first game at Dreidel I built end to end as its
                developer, with the lead developer&apos;s guidance and the project manager. It became one of the studio&apos;s best
                sellers of 2024.
            </p>
        </article>
    );
}
