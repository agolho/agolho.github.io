import { Note, SPACE, type NoteKind } from "./notation";

export type Beat = { title: string; sub?: string; step: number; kind: NoteKind };

/** Steps of a process as notes on one staff: across on wide screens, one short staff per row on phones. */
export default function Beats({ items, active, label, onLapis = false, onPick }: {
    items: Beat[];
    active?: number | null;
    label: string;
    onLapis?: boolean;
    onPick?: (i: number) => void;
}) {
    const line = onLapis ? "bg-vellum/55" : "bg-vermilion";
    const rest = onLapis ? "text-vellum" : "text-ink";
    return (
        <ol aria-label={label} className="flex flex-col md:flex-row">
            {items.map((b, i) => {
                const on = active === i;
                const body = (
                    <>
                        <span aria-hidden="true" className="relative block w-20 md:w-full h-20 md:h-28 shrink-0">
                            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[41px] md:h-[57px] flex flex-col justify-between">
                                {[0, 1, 2, 3, 4].map((l) => <span key={l} className={`block h-px ${line}`} />)}
                            </span>
                            <svg viewBox={`-100 ${-4 * SPACE} 200 ${8 * SPACE}`} className="absolute left-5 md:left-0 top-1/2 -translate-y-1/2 h-[82px] md:h-[114px] overflow-visible">
                                <Note kind={on ? "semiminim" : b.kind} x={0} step={b.step} className={on ? "text-lapis" : rest} />
                            </svg>
                        </span>
                        <span className="block md:pt-1 md:pr-4">
                            <span className={`block font-semibold leading-snug ${on ? "text-lapis" : ""}`}>{b.title}</span>
                            {b.sub && <span className={`block italic leading-snug ${onLapis ? "text-vellum/85" : "text-faded"}`}>{b.sub}</span>}
                        </span>
                    </>
                );
                const cls = "w-full h-full flex md:flex-col items-center md:items-start justify-start gap-4 md:gap-0 text-left";
                return (
                    <li key={b.title} className="flex-1">
                        {onPick ? <button type="button" onClick={() => onPick(i)} aria-current={on ? "step" : undefined} className={`${cls} cursor-pointer hover:text-lapis`}>{body}</button> : <div className={cls}>{body}</div>}
                    </li>
                );
            })}
        </ol>
    );
}
