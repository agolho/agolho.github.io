import { Emblem } from "./notation";
import { GitHubMark } from "./ui";

const LINKS = [
    { href: "#work", label: "Work" },
    { href: "#recall-lab", label: "Recall Lab" },
    { href: "#tooling", label: "Tooling" },
    { href: "#writing", label: "Writing" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
];

export default function Nav() {
    return (
        <nav aria-label="Sections" className="sticky top-0 z-40 w-full bg-vellum border-b border-ink/20 print:hidden">
            <div className="max-w-6xl mx-auto px-6 h-14 flex items-center gap-6">
                <a href="#top" className="shrink-0 flex items-center gap-3 font-semibold text-xl">
                    <Emblem className="h-8 w-9" />
                    <span className="hidden sm:inline">Yusuf Bektas</span>
                    <span className="sr-only sm:hidden">Yusuf Bektas, top of page</span>
                </a>
                <ul className="flex gap-5 overflow-x-auto whitespace-nowrap text-faded [scrollbar-width:none]">
                    {LINKS.map((l) => (
                        <li key={l.href}>
                            <a href={l.href} className="inline-flex items-center min-h-11 hover:text-vermilion transition-colors">{l.label}</a>
                        </li>
                    ))}
                </ul>
                <a href="https://github.com/agolho" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                    className="ml-auto shrink-0 hidden md:inline-flex p-2 hover:text-vermilion transition-colors">
                    <GitHubMark className="w-5 h-5" />
                </a>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
                    className="shrink-0 hidden md:inline-flex px-4 py-1 bg-ink text-vellum font-semibold hover:bg-lapis transition-colors">
                    CV
                </a>
            </div>
        </nav>
    );
}
