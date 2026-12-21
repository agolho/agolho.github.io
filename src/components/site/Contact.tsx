import { pillPrimary, pillSecondary } from "./ui";

// Shared by the home page and /showreel.
export default function Contact({
    title = "Like what you see?",
    body = "I'm a Unity / C# developer who specialises in game recall, audit and test tooling for regulated gaming, and I'm looking for my next team. I'm happy to walk you through Recall Lab, CaseForge or any of the code.",
}: {
    title?: string;
    body?: string;
}) {
    return (
        <section id="contact" aria-labelledby="contact-title" className="max-w-6xl mx-auto px-6 pb-20 pt-8 scroll-mt-16">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-transparent to-cyan-500/10 p-10 text-center space-y-5">
                <h2 id="contact-title" className="text-3xl md:text-4xl font-black">{title}</h2>
                <p className="text-slate-300 max-w-xl mx-auto">{body}</p>
                <div className="flex flex-wrap gap-3 justify-center">
                    <a href="https://www.linkedin.com/in/yusufbektas/" target="_blank" rel="noopener noreferrer" className={pillPrimary}>LinkedIn</a>
                    <a href="mailto:agolho@gmail.com" className={pillSecondary}>Email</a>
                    <a href="https://github.com/agolho" target="_blank" rel="noopener noreferrer" className={pillSecondary}>GitHub</a>
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={pillSecondary}>CV (PDF)</a>
                </div>
            </div>
            <footer className="mt-10 text-center text-xs font-mono text-slate-600">
                © {new Date().getFullYear()} Yusuf Bektas · Built with Next.js and Unity
            </footer>
        </section>
    );
}
