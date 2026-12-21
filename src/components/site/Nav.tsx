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
        <nav aria-label="Sections" className="sticky top-0 z-40 w-full bg-[#07070b]/80 backdrop-blur border-b border-white/5 print:hidden">
            <div className="max-w-6xl mx-auto px-6 h-14 flex items-center gap-6 text-sm">
                <a href="#top" className="font-black tracking-tight text-white shrink-0">Yusuf Bektas</a>
                <ul className="flex gap-5 overflow-x-auto whitespace-nowrap text-slate-400">
                    {LINKS.map((l) => (
                        <li key={l.href}>
                            <a href={l.href} className="hover:text-white transition-colors">{l.label}</a>
                        </li>
                    ))}
                </ul>
                <a href="https://github.com/agolho" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                    className="ml-auto shrink-0 hidden sm:inline-flex p-1.5 text-slate-300 hover:text-white transition-colors">
                    <GitHubMark className="w-5 h-5" />
                </a>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
                    className="ml-2 shrink-0 hidden sm:inline-flex px-4 py-1.5 rounded-full bg-white text-black font-bold hover:bg-cyan-200 transition-colors">
                    CV
                </a>
            </div>
        </nav>
    );
}
