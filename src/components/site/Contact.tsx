import { EmblemStaff } from "./notation";
import { primaryOnLapis, secondaryOnLapis } from "./ui";

// Shared by the home page and /showreel.
export default function Contact({
    title = "Like what you see?",
    body = "I'm a Unity / C# developer who specialises in game recall, audit and test tooling for regulated gaming, and I'm looking for my next team. I'm happy to walk you through Recall Lab, CaseForge or any of the code.",
}: {
    title?: string;
    body?: string;
}) {
    return (
        <section id="contact" aria-labelledby="contact-title" className="mt-16 bg-lapis text-vellum text-center overflow-hidden scroll-mt-14">
            <div className="max-w-6xl mx-auto px-6 pt-12 pb-8">
                <svg viewBox="-601 -560 1202 1120" className="block h-[200px] md:h-[260px] mx-auto overflow-visible [--emblem:var(--color-vellum)]" aria-hidden="true">
                    <EmblemStaff line="text-vellum/60" />
                </svg>
                <h2 id="contact-title" className="mt-6 text-4xl md:text-6xl font-medium tracking-tight leading-tight">{title}</h2>
                <p className="mt-4 text-xl leading-relaxed max-w-2xl mx-auto">{body}</p>
                <div className="mt-8 flex flex-wrap gap-3 justify-center">
                    <a href="https://www.linkedin.com/in/yusufbektas/" target="_blank" rel="noopener noreferrer" className={primaryOnLapis}>LinkedIn</a>
                    <a href="mailto:agolho@gmail.com" className={secondaryOnLapis}>Email</a>
                    <a href="https://github.com/agolho" target="_blank" rel="noopener noreferrer" className={secondaryOnLapis}>GitHub</a>
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={secondaryOnLapis}>CV (PDF)</a>
                </div>
                <footer className="mt-16 text-base italic text-vellum/80">
                    © {new Date().getFullYear()} Yusuf Bektas. Built with Next.js and Unity.
                </footer>
            </div>
        </section>
    );
}
