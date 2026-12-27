"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { EmblemStaff, Note, SPACE } from "./notation";
import { FIRST_SEED, fingerprint, pluck, writeTune } from "./tune";

const BEAT = 0.42; // seconds
const GAP = 172; // staff units between notes
const START = 900; // first note, right of the emblem

/** The opening staff: the emblem as its clef, then a tune written by a seed. Nothing sounds until Play is pressed. */
export default function Score() {
    const [seed, setSeed] = useState(FIRST_SEED);
    const [sounding, setSounding] = useState<number | null>(null);
    const audio = useRef<AudioContext | null>(null);
    const timers = useRef<number[]>([]);
    const tune = useMemo(() => writeTune(seed), [seed]);

    const stop = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
        audio.current?.close();
        audio.current = null;
        setSounding(null);
    };
    useEffect(() => () => {
        timers.current.forEach(clearTimeout);
        audio.current?.close();
    }, []);

    const play = (from: number) => {
        stop();
        const ctx = new AudioContext();
        audio.current = ctx;
        let t = 0.08;
        writeTune(from).forEach((n, i) => {
            const length = n.beats * BEAT;
            pluck(ctx, n.step, ctx.currentTime + t, Math.max(1, length * 1.4));
            timers.current.push(window.setTimeout(() => setSounding(i), t * 1000));
            t += length;
        });
        timers.current.push(window.setTimeout(stop, (t + 0.8) * 1000));
    };
    const rewrite = () => {
        const s = 1000 + Math.floor(Math.random() * 9000);
        setSeed(s);
        play(s);
    };

    const notes = (x0: number, gap: number) =>
        tune.map((n, i) => (
            <Note key={i} kind={n.kind} step={n.step} x={x0 + i * gap}
                className={`transition-colors duration-150 ${sounding === i ? "text-lapis" : "text-ink"}`} />
        ));

    const playing = sounding !== null;
    return (
        <div className="relative" data-track-area="score">
            <div className="max-w-6xl mx-auto px-6">
                <svg viewBox="-601 -560 1202 1120" className="block h-[190px] md:h-[320px] mx-auto lg:mx-0 overflow-visible [--emblem:var(--color-ink)]" aria-hidden="true">
                    <EmblemStaff />
                    <g className="hidden lg:inline">{notes(START, GAP)}</g>
                </svg>
                {/* Below lg the emblem has the first staff to itself and the tune moves to a second one. */}
                <svg viewBox="0 -460 2400 920" className="lg:hidden block w-full overflow-visible -mt-2" aria-hidden="true">
                    <g className="text-vermilion" fill="currentColor">
                        {[-2, -1, 0, 1, 2].map((l) => <rect key={l} x={-3000} y={l * SPACE - 4} width={9000} height={8} />)}
                    </g>
                    {notes(110, 181)}
                </svg>
            </div>
            <div className="max-w-6xl mx-auto px-6 lg:absolute lg:inset-x-0 lg:bottom-0 pointer-events-none">
                <div className="lg:ml-[400px] flex flex-wrap items-center gap-x-5 gap-y-1 pointer-events-auto">
                    <button type="button" data-track="tune-play" onClick={() => (playing ? stop() : play(seed))} className="min-h-11 inline-flex items-center gap-2 font-semibold text-lapis underline decoration-1 underline-offset-4 hover:text-vermilion">
                        {playing ? "Stop" : "Play this tune"}
                    </button>
                    <button type="button" data-track="tune-new-seed" onClick={rewrite} className="min-h-11 font-semibold text-lapis underline decoration-1 underline-offset-4 hover:text-vermilion">
                        Try another seed
                    </button>
                    <p className="text-base text-faded">
                        <span className="text-ink">Seed {seed}, record {fingerprint(tune)}.</span> The same seed always writes the same tune.
                    </p>
                </div>
            </div>
        </div>
    );
}
