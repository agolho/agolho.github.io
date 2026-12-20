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

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
        </a>
    );
}
