import { Glows, Gradient, pillPrimary, pillSecondary } from "./ui";

const STATS = [
    { value: "25+", label: "regulated slot titles at Dreidel, every one tested by BMM Labs" },
    { value: "Sole owner", label: "of game recall and audit, which I designed and built from scratch" },
    { value: "40+", label: "mobile games shipped at On Off Games, 2022 – 2024" },
];

export default function Hero() {
    return (
        <section id="top" className="relative w-full">
            <Glows />
            <div className="relative max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-16">
                <div className="grid md:grid-cols-[1.05fr_1fr] gap-12 items-center">
                    <div className="space-y-6 text-center md:text-left">
                        <div className="flex items-center gap-3 justify-center md:justify-start">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/avatar.png" alt="Yusuf Bektas" width={44} height={44} className="w-11 h-11 rounded-full object-cover border border-white/20" />
                            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/80 text-left">
                                Yusuf Bektas
                                <span className="block text-slate-400 tracking-[0.2em]">Senior Unity / C# developer</span>
                            </p>
                        </div>
                        <h1 className="text-4xl md:text-[3.4rem] lg:text-6xl font-black tracking-tight leading-[1.02]">
                            I build <Gradient>deterministic, testable</Gradient> game systems, and ship them at volume.
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                            Unity and C# across mobile, WebGL and casino cabinets. Right now I own the game recall
                            that replays any past round of a real-money slot exactly as it was played, for operators and regulators.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                            <a href="#recall-lab" className={pillPrimary}>▶ Try Recall Lab</a>
                            <a href="#work" className={pillSecondary}>See my work</a>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={pillSecondary}>CV (PDF)</a>
                        </div>
                    </div>

                    {/* Recall Lab in recall mode: the engineering, not the genre, on the first screen */}
                    <a href="#recall-lab" aria-label="Go to Recall Lab" className="block group">
                        <div className="rounded-2xl border border-white/15 bg-slate-900/80 overflow-hidden shadow-[0_30px_80px_-25px_rgba(34,211,238,0.45)] group-hover:-translate-y-1 transition-transform">
                            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-black/40" aria-hidden="true">
                                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                                <span className="ml-3 font-mono text-[11px] text-slate-500">recall-lab · round #2 · verified</span>
                            </div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/recall-lab/poster.jpg" width={1920} height={1080}
                                alt="Recall Lab in recall mode: round history, round data, events and replay controls beside the reels"
                                className="w-full aspect-video object-cover" />
                        </div>
                        <p className="mt-3 font-mono text-xs text-slate-500 text-center md:text-left">
                            Recall Lab: every round replays exactly from its record. <span className="text-cyan-300 group-hover:underline">Play it ↓</span>
                        </p>
                    </a>
                </div>

                <dl className="grid sm:grid-cols-3 gap-4 mt-14">
                    {STATS.map((s) => (
                        <div key={s.value} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                            <dt className="sr-only">{s.label}</dt>
                            <dd>
                                <div className="text-3xl font-black">{s.value}</div>
                                <div className="text-sm text-slate-400 mt-1 leading-snug">{s.label}</div>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
