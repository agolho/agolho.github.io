import { EMBLEM_PATH } from "./emblemPath";

// The notation the whole site is drawn with. Everything is in the emblem's own units: its hairlines end 126 units
// apart, so a staff space is 126 and the staff lines run straight into the emblem, which stands where a clef would.
export const SPACE = 126;
const LINES = [-2, -1, 0, 1, 2].map((n) => n * SPACE);
const HAIRLINE_END = 601; // where the emblem's middle hairlines stop
const SLANT = 45 / 126; // the emblem's own slant, which the broken staff follows

/** The emblem's outline, once per page. Everything else refers to it with <Emblem> or <use href="#emblem">. */
export function EmblemDefs() {
    return (
        <svg width="0" height="0" className="absolute" aria-hidden="true">
            <symbol id="emblem" viewBox="-610 -545 1220 1090" overflow="visible">
                <path d={EMBLEM_PATH} fill="currentColor" />
            </symbol>
        </svg>
    );
}

export function Emblem({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="-610 -545 1220 1090" className={className} aria-hidden="true">
            <use href="#emblem" x="-610" y="-545" width="1220" height="1090" />
        </svg>
    );
}

/** Five staff lines that break around the emblem. The four its hairlines reach thicken into them. */
export function EmblemStaff({ reach = 9000, line = "text-vermilion" }: { reach?: number; line?: string }) {
    return (
        <g className={line} fill="currentColor">
            {LINES.map((y) => {
                const left = -HAIRLINE_END - y * SLANT;
                const right = HAIRLINE_END - y * SLANT;
                const joinsLeft = y === -SPACE || y === 0;
                const joinsRight = y === 0 || y === SPACE;
                const taper = (x: number, dir: 1 | -1, joined: boolean) => {
                    const h = joined ? 5.5 : 2.6;
                    return `M${x} ${y - h}L${x + dir * 420} ${y - 2.6}H${x + dir * reach}V${y + 2.6}H${x + dir * 420}L${x} ${y + h}Z`;
                };
                return (
                    <g key={y}>
                        <path d={taper(left, -1, joinsLeft)} />
                        <path d={taper(right, 1, joinsRight)} />
                    </g>
                );
            })}
            <use href="#emblem" x="-610" y="-545" width="1220" height="1090" className="text-[var(--emblem)]" />
        </g>
    );
}

export type NoteKind = "breve" | "semibreve" | "minim" | "semiminim";

const SOLID = "M0 -72L54 0L0 72L-54 0Z";
const VOID = `${SOLID}M-13 -44L-37 -13L13 44L37 13Z`; // inner cut set off-centre, for a broad-nib stress
const BREVE = "M-70 -74H-58V-52H58V-74H70V74H58V52H-58V74H-70ZM-58 -22V22H58V-22Z";

/** One white-mensural note, as printed around 1500. `step` 0 is the bottom line, 8 the top line. */
export function Note({ kind, x, step, className = "" }: { kind: NoteKind; x: number; step: number; className?: string }) {
    const y = 2 * SPACE - (step * SPACE) / 2;
    const up = step < 5;
    return (
        <g transform={`translate(${x} ${y})`} className={className} fill="currentColor">
            <path fillRule="evenodd" d={kind === "breve" ? BREVE : kind === "semiminim" ? SOLID : VOID} />
            {(kind === "minim" || kind === "semiminim") && <path d={up ? "M-5 -66H5V-370H-5Z" : "M-5 66H5V370H-5Z"} />}
        </g>
    );
}

/** The custos: the small mark at the end of a line that shows where the next one begins. */
export function Custos({ x, step }: { x: number; step: number }) {
    return <path transform={`translate(${x} ${2 * SPACE - (step * SPACE) / 2})`} d="M-70 30L-40 -30L-6 34L28 -34L50 6L150 -170" fill="none" stroke="currentColor" strokeWidth="15" strokeLinejoin="bevel" />;
}

