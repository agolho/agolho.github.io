import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/site/Contact";

const description =
  "Early work, 2022–2023: a one-minute reel of small mobile games from Yusuf Bektas's first studio job, before he moved into recall and audit for regulated gaming.";

export const metadata: Metadata = {
  title: "Early work, 2022–2023 | Yusuf Bektas",
  description,
  openGraph: {
    type: "video.other",
    url: "/showreel",
    title: "Early work, 2022–2023 | Yusuf Bektas",
    description,
    images: [{ url: "/games-soup/posters/cover.jpg", width: 540, height: 960, alt: "A frame from the early-work reel" }],
  },
};

// Kept on purpose as a quiet archive page: the video only, no playable builds. The current work is on the home page.
const GAMES = [
  { name: "Seesaw Idle 3D", date: "Jul 2022" },
  { name: "Medusa Action Master", date: "Oct 2022" },
  { name: "Dragon Action Master", date: "Oct 2022" },
  { name: "Alphabet Rush", date: "Apr 2023" },
  { name: "Guitar Hi Rush", date: "Aug 2023" },
  { name: "Toy Car Run", date: "Sep 2023" },
];

export default function EarlyWork() {
  return (
    <main className="w-full min-h-screen bg-[#07070b] text-slate-100 overflow-x-hidden">
      <section className="relative w-full">
        <div className="relative max-w-5xl mx-auto px-6 pt-10 pb-16">
          <nav className="flex items-center justify-between text-sm text-slate-400 mb-12">
            <Link href="/" className="hover:text-white transition-colors">← Yusuf Bektas</Link>
            <Link href="/#work" className="hover:text-white transition-colors">Current work: recall and audit →</Link>
          </nav>

          <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
            <div className="space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500">Archive · 2022 – 2023 · On Off Games</p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">Early work</h1>
              <div className="space-y-4 text-slate-300 leading-relaxed max-w-xl">
                <p>
                  These are small hyper-casual mobile games from my first full-time studio job, after I moved from
                  teaching into development. The studio&apos;s model was speed: build a prototype in days, test it on
                  real players, keep the few that worked. This is where I learned to ship.
                </p>
                <p className="text-slate-400">
                  I&apos;ve since moved into regulated gaming, where I own game recall and audit for real-money slots.
                  This reel stays here as a record of where I started.
                </p>
              </div>
              <ul className="pt-2 grid sm:grid-cols-2 gap-x-8 gap-y-1.5 max-w-lg text-sm">
                {GAMES.map((g) => (
                  <li key={g.name} className="flex justify-between gap-3 border-b border-white/5 pb-1.5">
                    <span className="text-slate-300">{g.name}</span>
                    <span className="font-mono text-xs text-slate-500 pt-0.5">{g.date}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto">
              <div className="w-[240px] md:w-[260px] aspect-[9/16] rounded-[2rem] p-[8px] bg-slate-800">
                <div className="w-full h-full rounded-[1.6rem] overflow-hidden bg-black">
                  <video
                    className="w-full h-full object-cover"
                    src="/games-soup/reel.mp4"
                    poster="/games-soup/posters/cover.jpg"
                    data-track="showreel-watch-video"
                    muted
                    loop
                    playsInline
                    controls
                    preload="none"
                  />
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">One minute, muted</p>
            </div>
          </div>
        </div>
      </section>

      <Contact body="I'm a Unity / C# developer who specialises in game recall, audit and test tooling for regulated gaming. My current work is on the home page." />
    </main>
  );
}
