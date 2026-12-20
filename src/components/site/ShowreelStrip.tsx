import Link from "next/link";
import { Section } from "./ui";

// Same order as the reel (Games Soup, Assets/Editor/ReelSetup.cs) and the /showreel page.
const POSTERS = [
    { id: "alphabet", name: "Alphabet Rush" },
    { id: "guitar", name: "Guitar Hi Rush" },
    { id: "seesaw", name: "Seesaw Idle 3D" },
    { id: "toycar", name: "Toy Car Run" },
    { id: "medusa", name: "Medusa Action Master" },
    { id: "dragon", name: "Dragon Action Master" },
    // Not in the reel any more, but still my games from those years.
    { id: "printer", name: "Idle 3D Printer" },
    { id: "rowing", name: "Rowing Master" },
];

export default function ShowreelStrip() {
    return (
        <Section
            id="showreel"
            label="2022 – 2023 · On Off Games"
            title="Showreel"
            aside={<Link href="/showreel" className="hover:text-white transition-colors">Open the showreel →</Link>}
            lede="Six of the mobile games I developed, cut into one minute of live gameplay, plus two more from the same years. The reel runs as a single Unity 6 project with each game in its own assembly, played by a small bot, and every game in it is playable in the browser."
        >
            <Link href="/showreel" className="group block" aria-label="Open the showreel">
                <ul className="grid grid-cols-4 md:grid-cols-8 gap-3">
                    {POSTERS.map((p, i) => (
                        <li key={p.id} className="aspect-[9/14] overflow-hidden rounded-xl border border-white/10 bg-slate-900 group-hover:border-white/25 transition-colors">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`/games-soup/posters/${p.id}.jpg`}
                                alt={p.name}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                style={{ transitionDelay: `${i * 30}ms` }}
                            />
                        </li>
                    ))}
                </ul>
            </Link>
        </Section>
    );
}
