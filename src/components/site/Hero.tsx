import Link from "next/link";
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
                <div className="grid md:grid-cols-[1fr_auto] gap-12 items-center">
                    <div className="space-y-6 text-center md:text-left">
                        <div className="flex items-center gap-3 justify-center md:justify-start">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/avatar.png" alt="Yusuf Bektas" width={44} height={44} className="w-11 h-11 rounded-full object-cover border border-white/20" />
                            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/80 text-left">
                                Yusuf Bektas
                                <span className="block text-slate-400 tracking-[0.2em]">Senior Unity / C# developer</span>
                            </p>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.02]">
                            I build <Gradient>deterministic, testable</Gradient> game systems, and ship them at volume.
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                            Unity and C# across mobile, WebGL and casino cabinets. Right now I own the game recall
                            that replays any past round of a real-money slot exactly as it was played, for operators and regulators.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                            <a href="#recall-lab" className={pillPrimary}>▶ Try Recall Lab</a>
                            <Link href="/showreel" className={pillSecondary}>Watch the showreel</Link>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={pillSecondary}>CV (PDF)</a>
                        </div>
                    </div>

                    {/* The showreel, looping in a phone like on /showreel */}
                    <Link href="/showreel" aria-label="Open the showreel" className="mx-auto block group">
                        <div className="relative w-[180px] md:w-[260px] aspect-[9/16] rounded-[2.2rem] p-[9px] bg-gradient-to-b from-slate-700 to-slate-900 shadow-[0_30px_80px_-20px_rgba(217,70,239,0.45)] group-hover:-translate-y-1 transition-transform">
                            <div className="w-full h-full rounded-[1.75rem] overflow-hidden bg-black">
                                <video className="w-full h-full object-cover" src="/games-soup/reel.mp4" poster="/games-soup/posters/cover.jpg"
                                    autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
                            </div>
                        </div>
                    </Link>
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
