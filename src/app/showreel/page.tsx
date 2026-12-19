import type { Metadata } from "next";
import Link from "next/link";
import PlayInBrowser from "./PlayInBrowser";

const description =
  "Showreel 2022–2023: eight mobile games Yusuf Bektas developed at On Off Games, cut into one minute and playable in the browser.";

export const metadata: Metadata = {
  title: "Showreel 2022–2023 | Yusuf Bektas",
  description,
  openGraph: {
    type: "video.other",
    url: "/showreel",
    title: "Showreel 2022–2023 | Yusuf Bektas",
    description,
    images: [{ url: "/games-soup/posters/cover.jpg", width: 540, height: 960, alt: "Alphabet Rush in the showreel" }],
  },
};

type Game = {
  id: string;
  name: string;
  date: string;
  pitch: string;
  tags: string[];
  from: string;
  to: string;
  tilt: number;
  font: string;
};

// Same order, dates and title colours as the reel itself (Assets/Editor/ReelSetup.cs in Games Soup).
const GAMES: Game[] = [
  { id: "alphabet", name: "Alphabet Rush", date: "April 2023", pitch: "Swipe a letter crew through gates and merge them into bigger letters before the wall.", tags: ["Runner", "Merge", "Built-in RP"], from: "#ffe040", to: "#ff6b1a", tilt: -5, font: "font-black" },
  { id: "guitar", name: "Guitar Hi Rush", date: "August 2023", pitch: "Strum on the beat to charge a solo, then turn the solo into a guitar fight with robots.", tags: ["Rhythm", "Combat", "URP"], from: "#ff59c7", to: "#7a33ff", tilt: 4, font: "font-black italic uppercase" },
  { id: "seesaw", name: "Seesaw Idle 3D", date: "July 2022", pitch: "Launch a ragdoll off a seesaw across a city, through traffic, and count every broken bone.", tags: ["Physics", "Ragdoll", "Idle"], from: "#ffffff", to: "#66c7ff", tilt: -3, font: "font-black" },
  { id: "printer", name: "Idle 3D Printer", date: "January 2023", pitch: "Tap a 3D printer through each layer, then knock the supports off the finished model.", tags: ["Idle", "Tapper", "Cross-section shader"], from: "#99fff2", to: "#5980ff", tilt: 3, font: "font-black" },
  { id: "rowing", name: "Rowing Master", date: "September 2022", pitch: "Hold to row, ease off before the crew burns out, and race a rival boat to the finish.", tags: ["Idle", "Racing", "Stylized water"], from: "#d9ffff", to: "#1ab8f2", tilt: -4, font: "font-black uppercase" },
  { id: "toycar", name: "Toy Car Run", date: "September 2023", pitch: "Build a brick car with guns, then swerve down the track blasting everything in the way.", tags: ["Runner", "Shooter", "Crafting"], from: "#ffe633", to: "#f2261a", tilt: -3, font: "font-black uppercase" },
  { id: "medusa", name: "Medusa Action Master", date: "October 2022", pitch: "Aim Medusa's snake hair at limbs and turn a whole arena of soldiers to stone.", tags: ["Action", "Aim", "Ragdoll"], from: "#a6ff73", to: "#14945c", tilt: 0, font: "font-black uppercase" },
  { id: "dragon", name: "Dragon Action Master", date: "October 2022", pitch: "Hatch a dragon, then hold to breathe fire across platforms packed with enemies.", tags: ["Action", "Hold to fire", "VFX"], from: "#ffeb4d", to: "#f22e0d", tilt: 2, font: "font-black uppercase" },
];

export default function Showreel() {
  return (
    <main className="w-full min-h-screen bg-[#07070b] text-slate-100 overflow-x-hidden">
      {/* Hero */}
      <section className="relative w-full">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-fuchsia-600/20 blur-[120px]" />
          <div className="absolute top-20 -right-40 w-[32rem] h-[32rem] rounded-full bg-cyan-500/15 blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-amber-500/10 blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-10 pb-16">
          <nav className="flex items-center justify-between text-sm text-slate-400 mb-12">
            <Link href="/" className="hover:text-white transition-colors">← Yusuf Bektas</Link>
            <div className="flex gap-5">
              <a href="https://github.com/agolho" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/yusufbektas/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </nav>

          <div className="grid md:grid-cols-[1fr_auto] gap-12 items-center">
            <div className="space-y-6 text-center md:text-left">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80">Games Soup · Unity 6</p>
              <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9]">
                Show<span className="bg-gradient-to-r from-fuchsia-400 via-amber-300 to-cyan-300 bg-clip-text text-transparent">reel</span>
                <span className="block text-3xl md:text-4xl font-bold text-slate-400 mt-3 tracking-normal">2022 – 2023</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto md:mx-0 leading-relaxed">
                Eight mobile games I developed at On Off Games, cut into one minute of real gameplay.
                Every frame is the game running live, played by a small bot, and every game is playable.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                <PlayInBrowser />
                <a href="#games" className="px-6 py-3 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all font-semibold">
                  The eight games ↓
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="mx-auto">
              <div className="relative w-[270px] md:w-[300px] aspect-[9/16] rounded-[2.4rem] p-[10px] bg-gradient-to-b from-slate-700 to-slate-900 shadow-[0_30px_80px_-20px_rgba(217,70,239,0.45)]">
                <div className="w-full h-full rounded-[1.9rem] overflow-hidden bg-black">
                  <video
                    className="w-full h-full object-cover"
                    src="/games-soup/reel.mp4"
                    poster="/games-soup/posters/cover.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Games */}
      <section id="games" className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-10 border-b border-white/10 pb-4">
          <h2 className="text-3xl md:text-4xl font-black">In the reel</h2>
          <p className="font-mono text-xs uppercase tracking-widest text-slate-500">In order of appearance</p>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GAMES.map((g, i) => (
            <li key={g.id} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-white/30 transition-all hover:-translate-y-1">
              <div className="relative aspect-[9/14] overflow-hidden bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/games-soup/posters/${g.id}.jpg`} alt={`${g.name} gameplay`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <span className="absolute top-3 left-3 font-mono text-[11px] text-white/70 bg-black/50 rounded-full px-2 py-0.5">{String(i + 1).padStart(2, "0")}</span>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3
                    className={`text-2xl leading-none ${g.font} bg-clip-text text-transparent drop-shadow-[0_2px_0_rgba(0,0,0,0.9)]`}
                    style={{ backgroundImage: `linear-gradient(180deg, ${g.from}, ${g.to})`, transform: `rotate(${-g.tilt * 0.6}deg)` }}
                  >
                    {g.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 font-semibold">{g.date}</p>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <p className="text-sm text-slate-300 leading-relaxed">{g.pitch}</p>
                <div className="flex flex-wrap gap-1.5">
                  {g.tags.map((t) => (
                    <span key={t} className="text-[11px] font-mono text-slate-400 border border-white/10 rounded-full px-2 py-0.5">{t}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* How it's made */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <Feature title="One project, eight games">
            Each game&apos;s original scene, code and art lives in one Unity 6 project, in its own assembly.
            The reel loads the next game in the background while the current one plays, then cuts on a frozen frame.
          </Feature>
          <Feature title="Played live, not recorded">
            A small attract-mode bot per game taps, swipes, holds and aims like a calm player.
            It starts each game on a busy, late level and fast-forwards the intro while the screen is hidden.
          </Feature>
          <Feature title="The artists' work, as shipped">
            Materials, shaders and effects stay exactly as they were made. The music beds come from the same sound packs
            the studio licensed, and each title uses the game&apos;s own display font.
          </Feature>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-transparent to-cyan-500/10 p-10 text-center space-y-5">
          <h2 className="text-3xl md:text-4xl font-black">Like what you see?</h2>
          <p className="text-slate-300 max-w-xl mx-auto">I&apos;m a Unity game developer looking for my next team. If you&apos;d like a closer look at how the reel is built, I&apos;m happy to walk you through it.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="https://www.linkedin.com/in/yusufbektas/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white text-black font-bold hover:bg-cyan-200 transition-colors">LinkedIn</a>
            <a href="https://github.com/agolho" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full border border-white/20 hover:border-white/50 font-semibold transition-colors">GitHub</a>
            <a href="mailto:agolho@gmail.com" className="px-6 py-3 rounded-full border border-white/20 hover:border-white/50 font-semibold transition-colors">Email</a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Feature({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed">{children}</p>
    </div>
  );
}
