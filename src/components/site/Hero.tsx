import { EmblemStaff } from "./notation";
import { GitHubLink, primary, secondary } from "./ui";
import RecallWindow from "./RecallWindow";

export default function Hero() {
    return (
        <section id="top" className="w-full pt-6 md:pt-8 pb-10">
            <div className="max-w-6xl mx-auto px-6">
                <svg viewBox="-601 -560 1202 1120" className="block h-[190px] md:h-[280px] mx-auto overflow-visible [--emblem:var(--color-ink)]" aria-hidden="true">
                    <EmblemStaff />
                </svg>
            </div>
            <div className="max-w-6xl mx-auto px-6 pt-8 md:pt-10">
                <div className="grid lg:grid-cols-[1.45fr_1fr] gap-x-14 gap-y-6 items-end">
                    <div>
                        <div className="flex items-center gap-3">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/avatar.png" alt="Yusuf Bektas" width={48} height={48} className="w-12 h-12 rounded-full object-cover" />
                            <p className="leading-tight">
                                <span className="font-semibold">Yusuf Bektas</span>
                                <span className="block italic text-vermilion">Senior Unity / C# developer</span>
                            </p>
                        </div>
                        <h1 className="mt-5 text-[2.6rem] md:text-6xl font-medium tracking-tight leading-[1.02] text-balance">
                            I build deterministic, testable game systems, and ship them at volume.
                        </h1>
                    </div>
                    <div>
                        <p className="text-xl leading-relaxed">
                            Right now I own the game recall that replays any past round of a real-money slot exactly as it was played, and the test tooling that gets each game through lab certification.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <a href="#play-recall" data-track="recall-lab-play" className={primary}>Try Recall Lab</a>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={secondary}>CV (PDF)</a>
                            <GitHubLink href="https://github.com/agolho" />
                        </div>
                    </div>
                </div>

                <div className="mt-14">
                    <RecallWindow />
                </div>

                <p className="mt-10 text-xl md:text-2xl italic text-faded">
                    25+ regulated slot titles, every one lab-certified. Sole owner of recall and audit.
                </p>
            </div>
        </section>
    );
}
