import { SOURCES } from "../data";
import { useCountUp, useInView } from "../hooks";
import { SectionHeading } from "./Chrome";

function TrailMeta() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const datasets = useCountUp(3912, inView);
  const agencies = useCountUp(7, inView, 900);
  const moves = useCountUp(7, inView, 1100);
  return (
    <div ref={ref} className="grid grid-cols-3 gap-4 mb-10 md:mb-14 max-w-3xl">
      {[
        { v: `${Math.round(datasets).toLocaleString("en-SG")}+`, l: "datasets indexed" },
        { v: `${Math.round(agencies)}`, l: "agencies scanned" },
        { v: `${Math.round(moves)}`, l: "ninja moves compiled" },
      ].map((s, i) => (
        <div
          key={s.l}
          style={{ ["--rd" as string]: `${i * 120}ms` }}
          className={`reveal ${inView ? "in" : ""} border-l-2 border-chili pl-4`}
        >
          <div className="font-display text-3xl md:text-5xl text-mint tabular-nums">{s.v}</div>
          <div className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-fog mt-1">
            {s.l}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DataTrail() {
  const [ref, inView] = useInView<HTMLDivElement>(0.08);
  return (
    <section id="trail" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          kicker="01 · where the intel came from"
          title="THE DATA TRAIL"
          intro="Ninjas don't guess — they read what the state already publishes. These are the public portals we crawled, what we pulled from each, and how it became a move."
        />
        <TrailMeta />

        <div ref={ref} className="border border-line rounded-sm overflow-hidden bg-panel/40">
          {/* header row */}
          <div className="hidden md:grid grid-cols-12 gap-6 px-5 py-3 border-b border-line bg-ink2 font-mono text-[10px] uppercase tracking-[0.25em] text-dim">
            <div className="col-span-3">Agency / portal</div>
            <div className="col-span-5">What we pulled</div>
            <div className="col-span-3">Ninja use</div>
            <div className="col-span-1 text-right">Link</div>
          </div>

          {SOURCES.map((s, i) => (
            <a
              key={s.agency}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              style={{ ["--rd" as string]: `${i * 90}ms` }}
              className={`reveal ${inView ? "in" : ""} ledger-row block grid md:grid-cols-12 gap-2 md:gap-6 px-5 py-5 ${
                i !== SOURCES.length - 1 ? "border-b border-line/70" : ""
              }`}
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="font-mono text-[10px] text-chili">0{i + 1}</span>
                <span className="font-display text-xl md:text-2xl tracking-wide text-mint">{s.agency}</span>
              </div>
              <div className="md:col-span-5 text-sm text-fog leading-relaxed">{s.pulled}</div>
              <div className="md:col-span-3 text-sm text-mint/90 leading-relaxed border-l-2 border-amber/60 pl-3">
                {s.use}
              </div>
              <div className="md:col-span-1 md:text-right flex md:block items-center">
                <span className="row-arrow inline-block font-mono text-lg text-fog">↗</span>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-5 font-mono text-[11px] text-dim uppercase tracking-[0.15em]">
          ◈ All portals above are official &amp; free — the data moat here is reading what others scroll past.
        </p>
      </div>
    </section>
  );
}
