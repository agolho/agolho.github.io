import { Card, Section, Tags } from "./ui";
import Talks from "./Talks";

// Compact timeline: dates, title, one line. The detail lives in Work and in the CV.
const ROLES: { when: string; role: string; company: string; line: string; link?: { label: string; href: string } }[] = [
    {
        when: "May 2024 – now",
        role: "Frontend Developer (Game Systems)",
        company: "Dreidel Interactive",
        line: "Regulated real-money video slots for casino cabinets in Mexico and the USA. I designed and own game recall and audit across 25+ lab-certified titles, and build the team's pre-lab testing tools.",
    },
    {
        when: "Apr 2022 – May 2024",
        role: "Game Developer",
        company: "On Off Games",
        line: "My first full-time studio job after moving from teaching into development: small hyper- and hybrid-casual mobile games in Unity, built fast. 100+ prototypes, 10 soft launches, 3 global launches, and later led small dev teams on two hybrid-casual games.",
        link: { label: "Early-work reel →", href: "/showreel" },
    },
    {
        when: "2019 – 2022",
        role: "English Teacher (ESL)",
        company: "Ministry of National Education, Türkiye",
        line: "Taught English in state schools and kept classrooms of teenagers engaged. Explaining hard things simply is the part I still use, mentoring engineers and walking test labs through recall.",
    },
    {
        when: "2014 – 2018",
        role: "Freelance developer, alongside university",
        company: "Self-employed",
        line: "Websites and small calculation tools for local businesses. Taught myself Unity 5 and published my first game on Google Play in 2016.",
    },
];

const SKILLS = [
    { group: "Regulated gaming", items: ["Game recall", "Audit trails", "Deterministic replay", "Pre-lab test cases", "Lab certification (BMM Labs)"] },
    { group: "Engineering", items: ["C#", ".NET", "Unity 6 / 2022 LTS", "Blazor", "Editor tooling", "Reflection"] },
    { group: "Platforms", items: ["Casino cabinets", "WebGL", "iOS", "Android"] },
    { group: "Web", items: ["TypeScript", "Next.js", "React", "Node.js", "Firebase"] },
    { group: "Workflow", items: ["Git", "Unit testing (xUnit, Unity Test Framework)", "CI", "Claude Code"] },
];

const EDUCATION = [
    { title: "BS, Mathematics & Computer Science", school: "Afyon Kocatepe Üniversitesi" },
    { title: "BA, English Language & Literature", school: "Kocaeli Üniversitesi" },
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
                            <p className="mt-1 text-slate-300 leading-relaxed max-w-3xl">
                                {r.line}
                                {r.link && <> <a href={r.link.href} className="text-sm font-semibold text-slate-400 hover:text-cyan-300 whitespace-nowrap">{r.link.label}</a></>}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>

            <div className="mt-14 grid md:grid-cols-[1.3fr_1fr] gap-6 items-stretch">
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
                    <h3 className="text-lg font-bold mt-8 mb-2">Languages</h3>
                    <p className="text-sm text-slate-300">{LANGUAGES}</p>
                </Card>
            </div>

            <div className="mt-6">
                <Talks />
            </div>
        </Section>
    );
}
