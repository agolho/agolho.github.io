import { Note, SPACE, type NoteKind } from "./notation";
import { Section, textLink } from "./ui";
import Talks from "./Talks";

// Compact timeline: dates, title, one line. The detail lives in Work and in the CV.
// `note` is the note value beside each role; longer stays get longer notes, and the current one is still sounding.
const ROLES: { note: NoteKind; when: string; role: string; company: string; line: string; link?: { label: string; href: string } }[] = [
    {
        note: "semiminim",
        when: "May 2024 – now",
        role: "Frontend Developer (Game Systems)",
        company: "Dreidel Interactive",
        line: "Regulated real-money video slots for casino cabinets in Mexico and the USA. I designed and own game recall and audit across 25+ lab-certified titles, and build the team's pre-lab testing tools.",
    },
    {
        note: "minim",
        when: "Apr 2022 – May 2024",
        role: "Game Developer",
        company: "On Off Games",
        line: "My first full-time studio job after moving from teaching into development: small hyper- and hybrid-casual mobile games in Unity, built fast. 100+ prototypes, 10 soft launches, 3 global launches, and later led small dev teams on two hybrid-casual games.",
        link: { label: "Early-work reel", href: "/showreel" },
    },
    {
        note: "semibreve",
        when: "2019 – 2022",
        role: "English Teacher (ESL)",
        company: "Ministry of National Education, Türkiye",
        line: "Taught English in state schools and kept classrooms of teenagers engaged. Explaining hard things simply is the part I still use, mentoring engineers and walking test labs through recall.",
    },
    {
        note: "breve",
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

const LANGUAGES = "Turkish (native), English (professional), French and Russian (basic)";

export default function Experience() {
    return (
        <Section id="experience" title="Experience" seed={1538} aside={<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={textLink}>Full CV (PDF)</a>}>
            <ol>
                {ROLES.map((r) => (
                    <li key={r.company} className="border-t border-ink/25 first:border-ink py-7 grid grid-cols-[2.5rem_minmax(0,1fr)] md:grid-cols-[3.5rem_13rem_minmax(0,1fr)] gap-x-4 gap-y-1">
                        <svg viewBox={`-100 -390 200 ${4 * SPACE}`} aria-hidden="true" className="row-span-2 md:row-span-1 h-20 -mt-6 text-lapis overflow-visible">
                            <Note kind={r.note} x={0} step={4} />
                        </svg>
                        <p className="italic text-vermilion md:pt-0.5">{r.when}</p>
                        <div>
                            <h3 className="text-2xl font-semibold leading-tight">
                                {r.role}, <span className="font-normal">{r.company}</span>
                            </h3>
                            <p className="mt-2 leading-relaxed max-w-3xl">
                                {r.line}
                                {r.link && <> <a href={r.link.href} className={`${textLink} whitespace-nowrap`}>{r.link.label}</a></>}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>

            <div className="mt-10 border-t border-ink pt-8 grid md:grid-cols-[1.4fr_1fr] gap-x-14 gap-y-10">
                <div>
                    <h3 className="text-3xl font-medium tracking-tight mb-5">Skills</h3>
                    <dl className="grid sm:grid-cols-[10rem_minmax(0,1fr)] gap-x-6 gap-y-1 sm:gap-y-3">
                        {SKILLS.map((s) => (
                            <div key={s.group} className="contents">
                                <dt className="italic text-vermilion">{s.group}</dt>
                                <dd className="mb-3 sm:mb-0">{s.items.join(", ")}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <div>
                    <h3 className="text-3xl font-medium tracking-tight mb-5">Education</h3>
                    <ul className="space-y-3">
                        {EDUCATION.map((e) => (
                            <li key={e.title}>
                                <div>{e.title}</div>
                                <div className="italic text-faded">{e.school}</div>
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-3xl font-medium tracking-tight mt-9 mb-3">Languages</h3>
                    <p>{LANGUAGES}</p>
                </div>
            </div>

            <div className="mt-16">
                <Talks />
            </div>
        </Section>
    );
}
