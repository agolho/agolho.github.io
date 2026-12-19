import Link from "next/link";

// Same order as the reel (Games Soup, Assets/Editor/ReelSetup.cs).
const POSTERS = [
    { id: "alphabet", name: "Alphabet Rush" },
    { id: "guitar", name: "Guitar Hi Rush" },
    { id: "seesaw", name: "Seesaw Idle 3D" },
    { id: "printer", name: "Idle 3D Printer" },
    { id: "rowing", name: "Rowing Master" },
    { id: "toycar", name: "Toy Car Run" },
    { id: "medusa", name: "Medusa Action Master" },
    { id: "dragon", name: "Dragon Action Master" },
];

export default function ShowreelChapter() {
    return (
        <Link href="/showreel" className="block liquid-glass p-5 md:p-6 group hover:border-gold transition-colors">
            <ul className="grid grid-cols-4 md:grid-cols-8 gap-2" aria-hidden="true">
                {POSTERS.map((p, i) => (
                    <li key={p.id} className="aspect-[540/770] overflow-hidden rounded-md border border-white/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={`/games-soup/posters/${p.id}.jpg`}
                            alt=""
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            style={{ transitionDelay: `${i * 30}ms` }}
                        />
                    </li>
                ))}
            </ul>
            <div className="flex flex-col md:flex-row md:items-center gap-4 mt-5">
                <div className="w-12 h-12 shrink-0 rounded-full bg-gold flex items-center justify-center text-black text-xl font-bold group-hover:scale-110 transition-transform" aria-hidden="true">▶</div>
                <p className="flex-1 text-slate-300">
                    <span className="text-slate-100 font-semibold">Showreel 2022–2023.</span> Eight of the mobile games I developed,
                    cut into one minute of live gameplay played by a bot, built as a single Unity project. Every game in it is playable.
                </p>
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400 group-hover:text-yellow-300 transition-colors">Watch →</span>
            </div>
        </Link>
    );
}
