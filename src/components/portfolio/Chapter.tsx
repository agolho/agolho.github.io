import type { ReactNode } from "react";

// One chapter of the career story: an era label, a title and a short lede, then its proof.
export default function Chapter({
    id,
    era,
    title,
    lede,
    children,
}: {
    id: string;
    era: string;
    title: string;
    lede?: ReactNode;
    children: ReactNode;
}) {
    return (
        <section id={id} aria-labelledby={`${id}-title`} className="w-full scroll-mt-20 space-y-6">
            <header className="space-y-3 bg-black/75 backdrop-blur-md rounded-2xl px-5 py-5 md:px-7 border border-white/5">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-yellow-500/80 flex items-center gap-3">
                    <span className="h-px w-8 bg-yellow-500/60" aria-hidden="true" />
                    {era}
                </p>
                <h2 id={`${id}-title`} className="text-3xl md:text-5xl font-serif font-bold text-slate-100 leading-tight">
                    {title}
                </h2>
                {lede && <div className="text-slate-300 text-lg leading-relaxed max-w-3xl font-light">{lede}</div>}
            </header>
            {children}
        </section>
    );
}
