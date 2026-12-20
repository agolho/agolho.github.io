import Image from "next/image";
import { pillSecondary } from "./ui";

// A content-width card with the HIT Games Conference 2023 stage photo as its own background, dimmed on the left
// where the text sits so the speaker stays visible on the right.
const TALKS = [
    {
        title: "Make your games stand out: the magic of AI in game development",
        meta: "HIT Games Conference, Istanbul · April 2023 · speaker and stage moderator",
        watch: "https://www.youtube.com/watch?v=a7IjUQX7YJY",
    },
    {
        title: "HIT Games Conference 2024",
        meta: "Online moderator",
    },
];

export default function Talks() {
    return (
        <article id="talks" aria-labelledby="talks-title" className="relative isolate overflow-hidden rounded-2xl border border-white/10 scroll-mt-24">
            <Image
                src="/talks/hgc-2023-stage.jpg"
                alt="Yusuf Bektas on stage at HIT Games Conference 2023, in front of the slide “Make your games stand out”"
                fill
                loading="lazy"
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="-z-20 object-cover object-[55%_30%] md:object-[62%_35%]"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/[0.82] md:bg-transparent md:bg-[linear-gradient(90deg,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.9)_42%,rgba(0,0,0,0.45)_62%,rgba(0,0,0,0.2)_100%)]" />

            <div className="p-6 md:p-10 md:py-14 max-w-xl">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-300/80">Talks</p>
                <h3 id="talks-title" className="mt-2 text-2xl md:text-3xl font-black tracking-tight">On stage</h3>
                <ul className="mt-6 space-y-7">
                    {TALKS.map((t) => (
                        <li key={t.title}>
                            <h4 className="text-lg md:text-xl font-bold leading-snug">{t.title}</h4>
                            <p className="mt-1.5 text-sm text-slate-300">{t.meta}</p>
                            {t.watch && (
                                <a href={t.watch} target="_blank" rel="noopener noreferrer" className={`${pillSecondary} mt-4 bg-black/40 backdrop-blur-sm`}>
                                    ▶ Watch the talk ↗
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}
