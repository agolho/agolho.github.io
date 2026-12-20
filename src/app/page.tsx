import JackpotFooter from "@/components/JackpotFooter";
import Contact from "@/components/Contact";
import Inventory from "@/components/Inventory";
import GameRecall from "@/components/GameRecall";
import ShaderBackground from "@/components/ShaderBackground";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import Chapter from "@/components/portfolio/Chapter";
import RecallCaseStudy from "@/components/portfolio/RecallCaseStudy";
import RecallLab from "@/components/portfolio/RecallLab";
import HybridWeb3 from "@/components/portfolio/HybridWeb3";
import ShowreelChapter from "@/components/portfolio/ShowreelChapter";
import SideProjects from "@/components/portfolio/SideProjects";

// Newest and most senior work first; each chapter leads with the strongest proof that can be shown publicly.
export default function Home() {
  return (
    <main className="flex flex-col items-center w-full min-h-screen pb-24 relative overflow-x-hidden print:block print:min-h-0 print:pb-0">
      <ShaderBackground />
      <Nav />

      <div className="w-full max-w-4xl p-6 space-y-20 flex flex-col items-center">
        <Hero />

        <Chapter
          id="dreidel"
          era="2024 – now · Dreidel Interactive"
          title="Real-money slots and game recall"
          lede={
            <>
              Cabinet video slots for regulated markets in the USA and Mexico. I&apos;ve worked on 25+ titles, and I&apos;m the
              only person at the studio who owns game recall and audit.
            </>
          }
        >
          <RecallCaseStudy />
          <Inventory only="titles" />
        </Chapter>

        <Chapter
          id="recall-lab"
          era="Playable demo · source coming soon"
          title="Recall Lab"
          lede="An original 5×3 video slot with a full recall mode, built in the open to show the engineering regulated games need, without touching anyone's NDA."
        >
          <RecallLab />
        </Chapter>

        <Chapter
          id="hybrid"
          era="2023 – 2024"
          title="Hybrid casual and Web3"
          lede="Bigger games with longer sessions, and a WebGL games portal gated by NFT ownership."
        >
          <HybridWeb3 />
        </Chapter>

        <Chapter
          id="showreel"
          era="2022 – 2023 · On Off Games"
          title="Hyper-casual showreel"
          lede="Eight of the 40+ mobile projects I worked on at On Off Games: range, speed, and a lot of shipping."
        >
          <ShowreelChapter />
        </Chapter>

        <Chapter id="tools" era="Off the clock" title="Tools and side projects">
          <SideProjects />
        </Chapter>

        <div id="experience" className="w-full scroll-mt-20 space-y-12">
          <GameRecall />
          <Inventory only="stack" />
        </div>

        <div id="contact" className="w-full scroll-mt-20 flex flex-col items-center">
          <Contact />
        </div>
        <JackpotFooter />
      </div>
    </main>
  );
}
