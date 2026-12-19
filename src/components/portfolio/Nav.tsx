const LINKS = [
    { href: "#dreidel", label: "Real-money slots" },
    { href: "#recall-lab", label: "Recall Lab" },
    { href: "#hybrid", label: "Hybrid & Web3" },
    { href: "#showreel", label: "Showreel" },
    { href: "#tools", label: "Tools" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
];

export default function Nav() {
    return (
        <nav aria-label="Sections" className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur border-b border-yellow-500/20 no-print">
            <ul className="max-w-4xl mx-auto px-4 flex gap-5 overflow-x-auto whitespace-nowrap py-3 text-sm">
                <li className="font-serif font-bold text-gold mr-2">Yusuf Bektas</li>
                {LINKS.map((l) => (
                    <li key={l.href}>
                        <a href={l.href} className="text-slate-400 hover:text-yellow-300 transition-colors">{l.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
