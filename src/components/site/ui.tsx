import type { ReactNode } from "react";
import { Custos, Note, SPACE } from "./notation";
import { writeTune } from "./tune";

// Shared building blocks. The page is a printed Renaissance score: vellum, ink, vermilion for staves and rubrics,
// lapis for initials, links and whole fields. One family (EB Garamond) in roman and italic, no boxes, no pills.

/** The small red italic line a scribe would write above a passage. */
export function Rubric({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <p className={`italic text-lg text-vermilion ${className}`}>{children}</p>;
}

/** A woodcut initial: the letter in a lapis block, with the emblem's strokes enlarged as its strapwork. */
export function Initial({ letter }: { letter: string }) {
    return (
        <svg viewBox="0 0 100 100" className="shrink-0 w-20 h-20 md:w-28 md:h-28 bg-lapis" aria-hidden="true">
            <g className="text-[#4d6fc9]">
                <use href="#emblem" x="-62" y="-50" width="224" height="200" />
            </g>
            <rect x="4" y="4" width="92" height="92" fill="none" stroke="var(--color-vellum)" strokeWidth="1.2" />
            <text x="50" y="79" textAnchor="middle" fontSize="84" fontWeight="600" fill="var(--color-vellum)" className="font-sans">{letter}</text>
        </svg>
    );
}

/** A staff across the full window, with a few notes written by the section's own seed at its right-hand end. */
export function StaffRule({ seed }: { seed: number }) {
    const notes = writeTune(seed, 8);
    return (
        <div className="relative h-16 my-2" aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 w-screen -translate-x-1/2 -translate-y-1/2 h-[33px] flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map((l) => <span key={l} className="block h-px bg-vermilion" />)}
            </div>
            <svg viewBox={`0 ${-4 * SPACE} 1700 ${8 * SPACE}`} className="absolute right-0 top-1/2 -translate-y-1/2 h-16 overflow-visible text-ink">
                {notes.map((n, i) => <Note key={i} kind={n.kind} step={n.step} x={80 + i * 190} />)}
                <Custos x={1590} step={3} />
            </svg>
        </div>
    );
}

export function Section({
    id,
    title,
    lede,
    aside,
    seed,
    children,
}: {
    id: string;
    title: string;
    lede?: ReactNode;
    aside?: ReactNode;
    seed: number;
    children: ReactNode;
}) {
    return (
        <section id={id} aria-labelledby={`${id}-title`} className="max-w-6xl mx-auto px-6 pt-14 pb-10 scroll-mt-14">
            <StaffRule seed={seed} />
            <header className="mt-10 mb-12">
                <div className="flex items-end gap-2 md:gap-3">
                    <Initial letter={title[0]} />
                    <h2 id={`${id}-title`} className="text-4xl md:text-6xl font-medium tracking-tight leading-none md:pb-2.5 pb-1.5">
                        <span className="sr-only">{title}</span>
                        <span aria-hidden="true">{title.slice(1)}</span>
                    </h2>
                    {aside && <div className="hidden sm:block ml-auto italic text-lg text-faded pb-1">{aside}</div>}
                </div>
                {lede && <p className="mt-6 text-xl text-faded max-w-3xl leading-relaxed">{lede}</p>}
            </header>
            {children}
        </section>
    );
}

/** Keywords as one running line, the way an index entry is set. */
export function Tags({ items, className = "text-faded" }: { items: string[]; className?: string }) {
    return <p className={`italic ${className}`}>{items.join(", ")}</p>;
}

const button = "inline-flex items-center justify-center gap-2 min-h-12 px-5 py-2.5 text-lg font-semibold transition-colors";
export const primary = `${button} bg-ink text-vellum hover:bg-lapis`;
export const secondary = `${button} border border-ink/70 hover:bg-ink hover:text-vellum`;
// The same two on a lapis ground.
export const primaryOnLapis = `${button} bg-vellum text-ink hover:bg-white`;
export const secondaryOnLapis = `${button} border border-vellum/70 text-vellum hover:bg-vellum hover:text-ink`;
export const textLink = "text-lapis underline decoration-1 underline-offset-4 hover:text-vermilion";

export function GitHubMark({ className = "w-4 h-4" }: { className?: string }) {
    return (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
    );
}

/** Outline button linking to a GitHub repository or profile. */
export function GitHubLink({ href, className = secondary, label = "GitHub" }: { href: string; className?: string; label?: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            <GitHubMark /> {label}
        </a>
    );
}
