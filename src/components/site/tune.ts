import type { NoteKind } from "./notation";

// The notes on the decorative staves are written by a seed, so a section keeps the same phrase on every load.
export type TuneNote = { step: number; kind: NoteKind };

function rng(seed: number) {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const MOVES = [1, 1, 1, -1, -1, -1, 2, -2, 0, 4, -3];

export function writeTune(seed: number, count: number): TuneNote[] {
    const next = rng(seed);
    const note = (step: number, kind: NoteKind): TuneNote => ({ step, kind });
    const out = [note(1, "semibreve")];
    let step = 1;
    while (out.length < count - 2) {
        const move = MOVES[Math.floor(next() * MOVES.length)];
        step += step + move > 8 || step + move < 0 ? -move : move;
        const r = next();
        out.push(note(step, r < 0.4 ? "minim" : r < 0.75 ? "semiminim" : "semibreve"));
    }
    // Close by step onto the home note.
    out.push(note(2, "semibreve"), note(1, "breve"));
    return out;
}
