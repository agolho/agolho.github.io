import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Work from "@/components/site/Work";
import Experience from "@/components/site/Experience";
import SideProjects from "@/components/site/SideProjects";
import Contact from "@/components/site/Contact";

// One page: who I am and the Recall Lab window on the first screen, then work (Dreidel, its public proof,
// On Off Games with the showreel), a compact timeline, side projects and contact.
export default function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden">
      <Nav />
      <Hero />
      <Work />
      <Experience />
      <SideProjects />
      <Contact />
    </main>
  );
}
