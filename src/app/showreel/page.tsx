import type { Metadata } from "next";
import Link from "next/link";
import { Emblem } from "@/components/site/notation";
import { Rubric, StaffRule, textLink } from "@/components/site/ui";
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
    <main className="w-full min-h-screen overflow-x-clip">
      <section className="max-w-6xl mx-auto px-6 pt-5 pb-6">
        <nav className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 mb-6">
          <Link href="/" className="inline-flex items-center gap-3 text-xl font-semibold hover:text-vermilion transition-colors">
            <Emblem className="h-8 w-9" /> Yusuf Bektas
          </Link>
          <Link href="/#work" className={textLink}>Current work: recall and audit</Link>
        </nav>
        <StaffRule seed={1522} />

        <div className="mt-10 grid md:grid-cols-[1fr_auto] gap-14 items-start">
          <div>
            <Rubric>Archive, 2022 – 2023, On Off Games</Rubric>
            <h1 className="mt-1 text-5xl md:text-7xl font-medium tracking-tight leading-none">Early work</h1>
            <div className="mt-6 space-y-4 text-xl leading-relaxed max-w-xl">
                <p>
                  These are small hyper-casual mobile games from my first full-time studio job, after I moved from
                  teaching into development. The studio&apos;s model was speed: build a prototype in days, test it on
                  real players, keep the few that worked. This is where I learned to ship.
                </p>
                <p>
                  I&apos;ve since moved into regulated gaming, where I own game recall and audit for real-money slots.
                  This reel stays here as a record of where I started.
                </p>
              </div>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-10 max-w-xl border-t border-ink">
              {GAMES.map((g) => (
                <li key={g.name} className="flex justify-between gap-3 border-b border-ink/25 py-2">
                  <span>{g.name}</span>
                  <span className="italic text-faded">{g.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto">
            <div className="w-[260px] md:w-[300px] border border-ink p-2">
              <div className="aspect-[9/16] bg-black">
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
            <p className="mt-3 text-center italic text-faded">One minute, muted</p>
          </div>
        </div>
      </section>

      <Contact body="I'm a Unity / C# developer who specialises in game recall, audit and test tooling for regulated gaming. My current work is on the home page." />
    </main>
  );
}
