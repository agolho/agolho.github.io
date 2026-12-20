import { Card, Section, Tags } from "./ui";

const ROLES = [
    {
        role: "Frontend Developer (Game Systems)",
        company: "Dreidel Interactive",
        when: "May 2024 – now",
        points: [
            "Designed and built the game recall and audit system for cabinet video slots, and own it across 25+ titles.",
            "Build the testing and validation tools the team uses before games go to BMM Labs.",
            "Introduced AI-assisted coding with Claude to the team and helped peers adopt it, keeping the code modular.",
        ],
        tags: ["Unity", "C#", "Game recall", "Regulated gaming"],
    },
    {
        role: "Game Developer",
        company: "On Off Games",
        when: "Apr 2022 – May 2024",
        points: [
            "Led development and technical architecture of 40+ Unity mobile projects across hybrid-casual, puzzle and idle arcade.",
            "Integrated ad mediation (AppLovin MAX, Google Ads), analytics and attribution (GameAnalytics, Adjust, AppsFlyer).",
            "Built native bridges in Swift and Kotlin/Java, and owned delivery through Google Play Console and App Store Connect.",
            "Represented the studio at HIT Games Conference in Istanbul: speaker and stage moderator in 2023, online moderator in 2024.",
        ],
        tags: ["Unity", "C#", "Swift", "Kotlin", "AppLovin MAX"],
    },
];

const EARLIER =
    "Before 2022: indie Unity games published on Google Play and the App Store (first release in 2016), and freelance websites for local businesses.";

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
            <ol className="relative border-l border-white/10 ml-2 space-y-10">
                {ROLES.map((r) => (
                    <li key={r.company} className="pl-8 relative">
                        <span aria-hidden="true" className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-300" />
                        <p className="font-mono text-xs uppercase tracking-widest text-slate-500">{r.when}</p>
                        <h3 className="mt-1 text-xl md:text-2xl font-bold">
                            {r.role} <span className="text-slate-400 font-normal">· {r.company}</span>
                        </h3>
                        <ul className="mt-3 space-y-1.5 text-slate-300 leading-relaxed list-disc pl-5 marker:text-slate-600">
                            {r.points.map((p) => (
                                <li key={p}>{p}</li>
                            ))}
                        </ul>
                        <div className="mt-3">
                            <Tags items={r.tags} />
                        </div>
                    </li>
                ))}
            </ol>
            <p className="mt-8 ml-2 pl-8 text-sm text-slate-400 leading-relaxed max-w-3xl">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-500 mr-2">Earlier</span>
                {EARLIER}
            </p>

            <div className="mt-14 grid md:grid-cols-[1.3fr_1fr] gap-6">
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
                    <h3 className="text-lg font-bold mb-4">Education</h3>
                    <ul className="space-y-3">
                        {EDUCATION.map((e) => (
                            <li key={e.title}>
                                <div className="text-slate-200">{e.title}</div>
                                <div className="text-sm text-slate-500">{e.school}</div>
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-lg font-bold mt-8 mb-2">Talks</h3>
                    <ul className="space-y-3">
                        <li>
                            <a href="https://www.youtube.com/watch?v=a7IjUQX7YJY" target="_blank" rel="noopener noreferrer" className="group block">
                                <span className="text-slate-200 group-hover:text-white">Make your games stand out: the magic of AI in game development</span>
                                <span className="block text-sm text-slate-500">HIT Games Conference, Istanbul, April 2023 · speaker and stage moderator · <span className="text-cyan-300 group-hover:underline">Watch ↗</span></span>
                            </a>
                        </li>
                        <li>
                            <span className="text-slate-200">HIT Games Conference 2024</span>
                            <span className="block text-sm text-slate-500">Online moderator</span>
                        </li>
                    </ul>
                    <h3 className="text-lg font-bold mt-8 mb-2">Languages</h3>
                    <p className="text-sm text-slate-300">{LANGUAGES}</p>
                </Card>
            </div>
        </Section>
    );
}
