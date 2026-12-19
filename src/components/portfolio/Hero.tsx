import Link from "next/link";
import DebugProfile from "@/components/DebugProfile";

const STATS = [
    { value: "25+", label: "real-money slot titles at Dreidel since June 2024" },
    { value: "Sole owner", label: "of game recall and audit. Every title BMM-tested; many licensed and live in US casinos" },
    { value: "40+", label: "casual and hyper-casual titles shipped before that, 2022–2024" },
];

export default function Hero() {
    return (
        <section className="w-full liquid-glass p-6 md:p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-red-500/10 pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
                <DebugProfile />

                <div className="flex-1 text-center md:text-left space-y-5">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-400">
                            Yusuf Bektas · Senior Unity / C# developer
                        </p>
                        <h1 className="mt-3 text-3xl md:text-5xl font-serif font-bold text-slate-100 leading-[1.1]">
                            I build the systems behind <span className="text-gold gold-shimmer">regulated real-money slots</span>.
                        </h1>
                        <p className="mt-4 text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
                            Including the game recall that replays any past round exactly as it was played, for operators and regulators.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center md:justify-start gap-3">
                        <a href="#recall-lab" className="px-5 py-2.5 rounded-full bg-gold text-black font-bold hover:brightness-110 transition">
                            Recall Lab <span className="font-normal opacity-70">· coming soon</span>
                        </a>
                        <Link href="/showreel" className="px-5 py-2.5 rounded-full border border-yellow-500/50 text-yellow-300 hover:bg-yellow-500/10 transition">
                            ▶ Watch the showreel
                        </Link>
                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full border border-white/20 text-slate-200 hover:bg-white/5 transition">
                            Download CV
                        </a>
                    </div>
                </div>
            </div>

            <dl className="relative z-10 grid sm:grid-cols-3 gap-4 mt-10">
                {STATS.map((s) => (
                    <div key={s.value} className="bg-black/40 border border-yellow-500/20 rounded-lg p-4 text-center sm:text-left">
                        <dt className="sr-only">{s.label}</dt>
                        <dd>
                            <div className="text-gold font-serif font-bold text-3xl">{s.value}</div>
                            <div className="text-sm text-slate-400 mt-1 leading-snug">{s.label}</div>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
