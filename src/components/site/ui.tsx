import type { ReactNode } from "react";

// Shared building blocks in the /showreel style: near-black page, soft colour glows,
// heavy type, white pill for the main action, faint-bordered rounded cards, mono labels.

export function Glows({ className = "" }: { className?: string }) {
    return (
        <div aria-hidden="true" className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
            <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-fuchsia-600/20 blur-[120px]" />
            <div className="absolute top-20 -right-40 w-[32rem] h-[32rem] rounded-full bg-cyan-500/15 blur-[120px]" />
            <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-amber-500/10 blur-[120px]" />
        </div>
    );
}

export function Gradient({ children }: { children: ReactNode }) {
    return (
        <span className="bg-gradient-to-r from-fuchsia-400 via-amber-300 to-cyan-300 bg-clip-text text-transparent">
            {children}
        </span>
    );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <p className={`font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80 ${className}`}>{children}</p>;
}

export function Section({
    id,
    label,
    title,
    lede,
    aside,
    children,
}: {
    id: string;
    label?: string;
    title: ReactNode;
    lede?: ReactNode;
    aside?: ReactNode;
    children: ReactNode;
}) {
    return (
        <section id={id} aria-labelledby={`${id}-title`} className="max-w-6xl mx-auto px-6 py-16 scroll-mt-16">
            <header className="mb-10 space-y-4">
                {label && <Label>{label}</Label>}
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
                    <h2 id={`${id}-title`} className="text-3xl md:text-5xl font-black tracking-tight">{title}</h2>
                    {aside && <div className="font-mono text-xs uppercase tracking-widest text-slate-500">{aside}</div>}
                </div>
                {lede && <p className="text-lg text-slate-300 max-w-3xl leading-relaxed">{lede}</p>}
            </header>
            {children}
        </section>
    );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <div className={`rounded-2xl border border-white/10 bg-white/[0.02] ${className}`}>{children}</div>;
}

export function Tag({ children }: { children: ReactNode }) {
    return <span className="text-[11px] font-mono text-slate-400 border border-white/10 rounded-full px-2 py-0.5">{children}</span>;
}

export function Tags({ items }: { items: string[] }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {items.map((t) => (
                <Tag key={t}>{t}</Tag>
            ))}
        </div>
    );
}

const pillBase = "inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-colors";
export const pillPrimary = `${pillBase} bg-white text-black font-bold hover:bg-cyan-200`;
export const pillSecondary = `${pillBase} border border-white/15 hover:border-white/40 hover:bg-white/5`;
// Compact pills for card headers.
const pillSmBase = "shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full transition-colors";
export const pillSmPrimary = `${pillSmBase} bg-white text-black font-bold hover:bg-cyan-200`;
export const pillSmSecondary = `${pillSmBase} font-semibold border border-white/15 hover:border-white/40 hover:bg-white/5`;

export function GitHubMark({ className = "w-4 h-4" }: { className?: string }) {
    return (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
    );
}

/** Outline pill linking to a GitHub repository or profile. */
export function GitHubPill({ href, className = pillSmSecondary, label = "GitHub" }: { href: string; className?: string; label?: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            <GitHubMark /> {label}
        </a>
    );
}

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
        </a>
    );
}
