import Image from "next/image";
import { primary } from "./ui";

// The HIT Games Conference 2023 stage photo beside the talks, as a plate in a book.
const TALKS = [
    {
        title: "Make your games stand out: the magic of AI in game development",
        meta: "HIT Games Conference, Istanbul, April 2023, speaker and stage moderator",
        watch: "https://www.youtube.com/watch?v=a7IjUQX7YJY",
    },
    {
        title: "HIT Games Conference 2024",
        meta: "Online moderator",
    },
];

export default function Talks() {
    return (
        <article id="talks" aria-labelledby="talks-title" className="grid md:grid-cols-[1.25fr_1fr] gap-x-14 gap-y-8 items-center border-t border-ink pt-8 scroll-mt-20">
            <div className="border border-ink p-1.5 md:p-2">
                <div className="relative aspect-[16/10]">
                    <Image
                        src="/talks/hgc-2023-stage.jpg"
                        alt="Yusuf Bektas on stage at HIT Games Conference 2023, in front of the slide “Make your games stand out”"
                        fill
                        loading="lazy"
                        sizes="(min-width: 768px) 600px, 100vw"
                        className="object-cover object-[62%_35%]"
                    />
                </div>
            </div>
            <div>
                <h3 id="talks-title" className="text-3xl md:text-4xl font-medium tracking-tight">On stage</h3>
                <ul className="mt-5 space-y-6">
                    {TALKS.map((t) => (
                        <li key={t.title}>
                            <h4 className="text-xl font-semibold leading-snug">{t.title}</h4>
                            <p className="mt-1 italic text-faded">{t.meta}</p>
                            {t.watch && <a href={t.watch} target="_blank" rel="noopener noreferrer" className={`${primary} mt-4`}>Watch the talk</a>}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}
