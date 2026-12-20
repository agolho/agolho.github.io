import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import RecallLab from "@/components/site/RecallLab";
import ShowreelStrip from "@/components/site/ShowreelStrip";
import Work from "@/components/site/Work";
import Experience from "@/components/site/Experience";
import SideProjects from "@/components/site/SideProjects";
import Contact from "@/components/site/Contact";

// One page: who I am and something to play on the first screen, then the proof, newest and strongest first.
export default function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden">
      <Nav />
      <Hero />
      <RecallLab />
      <Work />
      <ShowreelStrip />
      <Experience />
      <SideProjects />
      <Contact />
    </main>
  );
}
