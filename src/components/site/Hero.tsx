import { Glows, Gradient, pillPrimary, pillSecondary } from "./ui";

const STATS = [
    { value: "25+", label: "regulated slot titles at Dreidel, every one tested by BMM Labs" },
    { value: "Sole owner", label: "of game recall and audit, which I designed and built from scratch" },
    { value: "Speaker", label: "HIT Games Conference, Istanbul: a talk on AI in game development (2023), moderating in 2024" },
];

export default function Hero() {
    return (
        <section id="top" className="relative w-full">
            <Glows />
            <div className="relative max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-16">
                <div className="grid md:grid-cols-[1.6fr_1fr] gap-12 items-center">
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

                    {/* Recall Lab in recall mode, phone-shaped: reels on top, the recall panel below, looping */}
                    <a href="#recall-lab" aria-label="Go to Recall Lab" className="block group justify-self-center md:justify-self-end w-full max-w-[300px]">
                        <div className="rounded-[2.2rem] border border-white/20 bg-slate-900 p-2 shadow-[0_30px_80px_-25px_rgba(34,211,238,0.45)] group-hover:-translate-y-1 transition-transform">
                            <div className="relative rounded-[1.7rem] overflow-hidden bg-black aspect-[540/992]">
                                <video src="/recall-lab/recall-tall.mp4" poster="/recall-lab/recall-tall.jpg"
                                    autoPlay muted loop playsInline preload="metadata"
                                    aria-label="Recall Lab replaying a hold and spin round and a free-spins round, then catching a tampered record"
                                    className="absolute inset-0 w-full h-full object-cover" />
                            </div>
                        </div>
                        <p className="mt-3 font-mono text-xs text-slate-500 text-center">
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
