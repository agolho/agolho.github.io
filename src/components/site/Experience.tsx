import { Card, Section, Tags } from "./ui";

// Compact timeline: dates, title, one line. The detail lives in Work and in the CV.
const ROLES = [
    {
        when: "May 2024 – now",
        role: "Frontend Developer (Game Systems)",
        company: "Dreidel Interactive",
        line: "Video slots for casino cabinets. I designed and own game recall and audit across 25+ BMM-tested titles, and build the team's pre-lab testing tools.",
    },
    {
        when: "Apr 2022 – May 2024",
        role: "Game Developer",
        company: "On Off Games",
        line: "Hyper- and hybrid-casual mobile games in Unity: 100+ prototypes, 10 soft launches, 3 global launches, with ads, analytics and native bridges.",
    },
    {
        when: "Before 2022",
        role: "Indie developer and freelancer",
        company: "Self-employed",
        line: "Unity games on Google Play and the App Store (first release in 2016), and websites for local businesses.",
    },
];

const SKILLS = [
    { group: "Game development", items: ["C#", "Unity 6 / 2022 LTS", "URP", "Editor tooling", "Addressables", "Deterministic replay"] },
    { group: "Platforms", items: ["iOS", "Android", "WebGL", "Casino cabinets"] },
    { group: "Mobile SDKs", items: ["AppLovin MAX", "GameAnalytics", "Adjust", "AppsFlyer", "Swift and Kotlin bridges"] },
    { group: "Web", items: ["TypeScript", "Next.js", "React", "Node.js", "Firebase"] },
    { group: "Workflow", items: ["Git", "Unit testing", "Claude Code"] },
];

const EDUCATION = [
    { title: "BS, Mathematics & Computer Science", school: "Afyon Kocatepe Üniversitesi" },
    { title: "BA, English Language & Literature", school: "Kocaeli Üniversitesi" },
    { title: "Full Stack Web Development", school: "freeCodeCamp" },
    { title: "Pedagogical Formation", school: "Kocaeli Üniversitesi" },
];

const LANGUAGES = "Turkish (native) · English (professional) · French and Russian (basic)";

export default function Experience() {
    return (
        <Section id="experience" label="Career" title="Experience" aside={<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Full CV (PDF) →</a>}>
            <ol className="relative border-l border-white/10 ml-2 space-y-8">
                {ROLES.map((r) => (
                    <li key={r.company} className="pl-8 relative grid md:grid-cols-[11rem_1fr] gap-x-6 gap-y-1">
                        <span aria-hidden="true" className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-300" />
                        <p className="font-mono text-xs uppercase tracking-widest text-slate-500 md:pt-1.5">{r.when}</p>
                        <div>
                            <h3 className="text-lg md:text-xl font-bold">
                                {r.role} <span className="text-slate-400 font-normal">· {r.company}</span>
                            </h3>
                            <p className="mt-1 text-slate-300 leading-relaxed max-w-3xl">{r.line}</p>
                        </div>
                    </li>
                ))}
            </ol>

            <div className="mt-14 grid md:grid-cols-[1.3fr_1fr] gap-6 items-start">
                <div className="space-y-6">
                <Card className="p-6">
                    <h3 className="text-lg font-bold mb-4">Skills</h3>
                    <dl className="space-y-4">
                        {SKILLS.map((s) => (
                            <div key={s.group}>
                                <dt className="font-mono text-xs uppercase tracking-widest text-cyan-300/80 mb-2">{s.group}</dt>
                                <dd><Tags items={s.items} /></dd>
                            </div>
                        ))}
                    </dl>
                </Card>
                <Card className="p-6">
                    <h3 className="text-lg font-bold mb-3">Talks</h3>
                    <ul className="space-y-3">
                        <li>
                            <a href="https://www.youtube.com/watch?v=a7IjUQX7YJY" target="_blank" rel="noopener noreferrer" className="group block">
                                <span className="text-slate-200 group-hover:text-white">Make your games stand out: the magic of AI in game development</span>
                                <span className="block text-sm text-slate-500">HIT Games Conference, Istanbul, April 2023 · speaker and stage moderator · <span className="text-cyan-300 group-hover:underline whitespace-nowrap">Watch ↗</span></span>
                            </a>
                        </li>
                        <li>
                            <span className="text-slate-200">HIT Games Conference 2024</span>
                            <span className="block text-sm text-slate-500">Online moderator</span>
                        </li>
                    </ul>
                </Card>
                </div>
                <Card className="p-6">
                    <h3 className="text-lg font-bold mb-4">Education</h3>
                    <ul className="space-y-3">
                        {EDUCATION.map((e) => (
                            <li key={e.title}>
                                <div className="text-slate-200">{e.title}</div>
                                <div className="text-sm text-slate-500">{e.school}</div>
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-lg font-bold mt-8 mb-2">Languages</h3>
                    <p className="text-sm text-slate-300">{LANGUAGES}</p>
                </Card>
            </div>
        </Section>
    );
}
