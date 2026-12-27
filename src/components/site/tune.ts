import type { NoteKind } from "./notation";

// A tune written by a seed. Same seed, same notes, every time: the idea behind Recall Lab in four bars.
export type TuneNote = { step: number; kind: NoteKind; beats: number };
export const NOTES_PER_TUNE = 13;
export const FIRST_SEED = 1501; // the year Petrucci printed the first book of polyphonic music from movable type

function rng(seed: number) {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const BEATS: Record<NoteKind, number> = { breve: 3, semibreve: 2, minim: 1, semiminim: 0.5 };
const MOVES = [1, 1, 1, -1, -1, -1, 2, -2, 0, 4, -3];

export function writeTune(seed: number, count = NOTES_PER_TUNE): TuneNote[] {
    const next = rng(seed);
    const note = (step: number, kind: NoteKind): TuneNote => ({ step, kind, beats: BEATS[kind] });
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

/** Fingerprint of the written notes (FNV-1a), shown beside the seed. */
export function fingerprint(tune: TuneNote[]): string {
    let h = 0x811c9dc5;
    for (const c of tune.map((n) => `${n.step}${n.kind}`).join("|")) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0;
    return h.toString(16).padStart(8, "0");
}

const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const frequency = (step: number) => {
    const d = step - 1; // step 1 is the home note
    const octave = Math.floor(d / 7);
    return 220 * 2 ** (octave + DORIAN[d - octave * 7] / 12);
};

/** A plucked string (Karplus-Strong), close enough to a lute. */
export function pluck(ctx: AudioContext, step: number, at: number, seconds: number) {
    const rate = ctx.sampleRate;
    const period = Math.round(rate / frequency(step));
    const buffer = ctx.createBuffer(1, Math.floor(rate * seconds), rate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
        data[i] = i < period ? Math.random() * 2 - 1 : 0.4985 * (data[i - period] + data[i - period + (i > period ? -1 : 0)]);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 2600;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.5, at);
    gain.gain.setTargetAtTime(0, at + seconds * 0.7, seconds * 0.1);
    source.connect(tone).connect(gain).connect(ctx.destination);
    source.start(at);
}
