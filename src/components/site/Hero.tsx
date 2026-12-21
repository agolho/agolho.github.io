import { GitHubPill, Glows, Gradient, pillPrimary, pillSecondary } from "./ui";
import RecallWindow from "./RecallWindow";

export default function Hero() {
    return (
        <section id="top" className="relative w-full">
            <Glows />
            <div className="relative max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-16">
                <div className="space-y-6 text-center md:text-left max-w-4xl">
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/avatar.png" alt="Yusuf Bektas" width={44} height={44} className="w-11 h-11 rounded-full object-cover border border-white/20" />
                        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/80 text-left">
                            Yusuf Bektas
                            <span className="block text-slate-400 tracking-[0.2em]">Game recall &amp; audit developer · Unity / C#</span>
                        </p>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.02]">
                        I build the <Gradient>recall and audit</Gradient> systems regulated slot games need to pass certification.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                        Operators, regulators and test labs use my recall to replay any past round of a real-money slot exactly as it was played. I also build the test tooling that gets each game through lab certification.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                        <a href="#play-recall" data-track="recall-lab-play" className={pillPrimary}>▶ Try Recall Lab</a>
                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={pillSecondary}>CV (PDF)</a>
                        <GitHubPill href="https://github.com/agolho" className={pillSecondary} />
                    </div>
                </div>

                <div className="mt-12">
                    <RecallWindow />
                </div>

                <p className="mt-8 text-center md:text-left font-mono text-xs md:text-sm uppercase tracking-widest text-slate-400">
                    25+ regulated slot titles <span className="text-slate-600">·</span> every one lab-certified <span className="text-slate-600">·</span> sole owner of recall and audit
                </p>
            </div>
        </section>
    );
}
