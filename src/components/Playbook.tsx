import { useState } from "react";
import { CLEARANCES, MOVES } from "../data";
import { useInView } from "../hooks";
import { SectionHeading } from "./Chrome";

function MoveBlock({ n, title, body, chip, index }: { n: string; title: string; body: string; chip: string; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  return (
    <div
      ref={ref}
      style={{ ["--rd" as string]: `${index * 60}ms` }}
      className={`reveal ${inView ? "in" : ""} relative grid grid-cols-[64px_1fr] sm:grid-cols-[110px_1fr] gap-4 sm:gap-8 py-9 border-b border-line/70 group`}
    >
      <span className="move-num font-display text-6xl sm:text-8xl leading-none select-none">
        {n}
      </span>
      <div>
        <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-mint leading-tight">{title}</h3>
        <p className="mt-3 text-fog leading-relaxed text-[15px] max-w-xl">{body}</p>
        <span className="inline-block mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-jade border border-jade/40 bg-jade/5 px-3 py-1.5 rounded-[2px]">
          ◈ {chip}
        </span>
      </div>
    </div>
  );
}

function RedTape() {
  const [cleared, setCleared] = useState<Record<string, boolean>>({});
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  const count = Object.values(cleared).filter(Boolean).length;

  return (
    <div ref={ref} className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-chili mb-3 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-chili" />
            05 · clearance board
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-wide text-mint">
            RED-TAPE RADAR
          </h2>
          <p className="mt-4 text-fog leading-relaxed max-w-xl">
            The licences that stand between you and a legal first dollar — with real costs and real timelines.
            Tick them off as you clear them; the bar tracks your readiness.
          </p>
        </div>
        <div className="min-w-[220px]">
          <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] mb-2">
            <span className="text-fog">Clearance</span>
            <span className="text-jade tabular-nums">{count}/{CLEARANCES.length}</span>
          </div>
          <div className="h-3 bg-ink2 border border-line rounded-[2px] overflow-hidden">
            <div className="bar-fill h-full bg-jade" style={{ width: inView ? `${(count / CLEARANCES.length) * 100}%` : "0%" }} />
          </div>
          <p className="font-mono text-[10px] text-dim mt-2 uppercase tracking-[0.15em]">
            {count === 0 ? "status: unlicensed ghost" : count === CLEARANCES.length ? "status: fully operational ✓" : "status: going legit…"}
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CLEARANCES.map((c, i) => {
          const done = !!cleared[c.id];
          return (
            <div
              key={c.id}
              style={{ ["--rd" as string]: `${i * 80}ms` }}
              className={`reveal ${inView ? "in" : ""} card-lift relative bg-panel/60 border rounded-sm p-5 flex flex-col ${
                done ? "border-jade/60" : "border-line"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-display text-xl tracking-wide text-mint leading-tight">{c.name}</p>
                <span className={`stamp shrink-0 ${done ? "force jade" : "pending"}`}>
                  {done ? "cleared" : "pending"}
                </span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim mt-2">{c.agency}</p>
              <p className="mt-3 text-[13px] text-fog leading-relaxed flex-1">{c.note}</p>
              <div className="flex items-center gap-4 mt-4 font-mono text-[11px] text-mint">
                <span className="text-amber">{c.cost}</span>
                <span className="text-dim">·</span>
                <span>{c.time}</span>
                <a href={c.url} target="_blank" rel="noreferrer" className="ml-auto text-fog hover:text-chili transition-colors duration-200">
                  portal ↗
                </a>
              </div>
              <button
                onClick={() => setCleared((s) => ({ ...s, [c.id]: !s[c.id] }))}
                aria-pressed={done}
                className={`mt-4 w-full font-mono text-[10px] uppercase tracking-[0.22em] py-2.5 rounded-sm border transition-all duration-300 ${
                  done
                    ? "border-jade text-jade bg-jade/10"
                    : "border-line text-fog hover:border-chili hover:text-chili"
                }`}
              >
                {done ? "✓ marked cleared — undo" : "mark as cleared"}
              </button>
            </div>
          );
        })}
      </div>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.15em] text-dim">
        ◈ Indicative fees &amp; timelines — always confirm on the official portal before filing. Not legal advice.
      </p>
    </div>
  );
}

export default function Playbook() {
  const [ref, inView] = useInView<HTMLDivElement>(0.1);
  return (
    <section id="moves" className="relative py-20 md:py-28 border-t border-line/60 bg-ink2/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* sticky rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="04b · execution doctrine"
                title="SIX NINJA MOVES"
                intro="From zero to first legal sale — in order. Each move costs less than a night out, and every one of them leans on a public scheme somebody else forgot to use."
              />
              <div className="hidden lg:block border border-line rounded-sm bg-panel/50 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-dim mb-3">Total doctrine cost</p>
                <p className="font-display text-5xl text-amber tabular-nums">≈ S$615</p>
                <p className="text-fog text-sm mt-2 leading-relaxed">
                  ACRA S$115 + hygiene course ≈S$125 + first-year stall licence ≈S$190 + NEA tender deposit S$0–185.
                  SkillsFuture credit alone covers the training line.
                </p>
              </div>
            </div>
          </div>

          {/* moves */}
          <div ref={ref} className="lg:col-span-8">
            {MOVES.map((m, i) => (
              <MoveBlock key={m.n} {...m} index={i} />
            ))}
            <div className="py-9">
              <a
                href="#board"
                className="group inline-flex items-center gap-3 bg-amber text-ink font-mono text-xs uppercase tracking-[0.2em] px-6 py-3.5 rounded-sm hover:bg-chili hover:text-mint transition-colors duration-300"
              >
                Back to the board — pick your move
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </a>
            </div>
          </div>
        </div>

        <RedTape />
      </div>
    </section>
  );
}
