import { useState } from "react";
import { TOWNS } from "../data";
import { useInView } from "../hooks";
import { SectionHeading } from "./Chrome";

const MAX_POP = 300000;
const MAX_RENT = 1500;
const MAX_NODE = 100000;

function Bar({
  label,
  display,
  pct,
  hue,
  inView,
  sub,
}: {
  label: string;
  display: string;
  pct: number;
  hue: string;
  inView: boolean;
  sub?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">{label}</span>
        <span className="font-mono text-sm font-semibold text-mint">
          {display} {sub && <span className="text-dim text-[11px] font-normal">{sub}</span>}
        </span>
      </div>
      <div className="h-3 bg-ink2 border border-line/70 rounded-[2px] overflow-hidden">
        <div
          className={`bar-fill h-full ${hue}`}
          style={{ width: inView ? `${Math.min(100, pct)}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Battleground() {
  const [sel, setSel] = useState(2); // Jurong West — best ratio
  const t = TOWNS[sel];
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  const [stripRef, stripInView] = useInView<HTMLDivElement>(0.15);

  return (
    <section id="ground" className="relative py-20 md:py-28 border-t border-line/60 bg-ink2/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          kicker="03 · territory"
          title="PICK YOUR BATTLEGROUND"
          intro="Crowd size × rent floor × licence friction — three public numbers decide where a side hustle lives or dies. Select a town; the data does the arguing."
        />

        {/* town chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {TOWNS.map((town, i) => (
            <button
              key={town.name}
              onClick={() => setSel(i)}
              className={`font-display text-sm md:text-base tracking-wide px-4 py-2.5 rounded-sm border transition-all duration-300 ${
                sel === i
                  ? "bg-amber text-ink border-amber shadow-[0_0_24px_rgba(255,179,92,0.3)] -translate-y-0.5"
                  : "border-line text-fog hover:border-amber/70 hover:text-mint"
              }`}
            >
              {town.name}
            </button>
          ))}
        </div>

        <div ref={ref} key={t.name} className="grid lg:grid-cols-12 gap-8">
          {/* left: verdict */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-chili">{t.region} region</p>
            <h3 className="font-display text-6xl md:text-7xl tracking-wide text-mint mt-2 leading-none">{t.name}</h3>
            <div className="mt-6 border-l-2 border-jade bg-panel/60 px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-jade mb-2">Ninja verdict</p>
              <p className="text-mint/90 leading-relaxed text-sm md:text-base">{t.verdict}</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="border border-line rounded-sm px-4 py-3 bg-ink/40">
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">Foot-traffic node</div>
                <div className="text-sm font-semibold text-mint mt-1 leading-snug">{t.node}</div>
              </div>
              <div className="border border-line rounded-sm px-4 py-3 bg-ink/40">
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">Stall rent band</div>
                <div className="text-sm font-semibold text-amber mt-1 leading-snug font-mono">
                  S${t.rentLow}–{t.rentHigh.toLocaleString("en-SG")}/mo
                </div>
              </div>
            </div>
          </div>

          {/* right: bars */}
          <div className="lg:col-span-7 space-y-7 lg:pt-4">
            <Bar
              label="Resident population"
              display={t.population.toLocaleString("en-SG")}
              sub="residents"
              pct={(t.population / MAX_POP) * 100}
              hue="bg-jade"
              inView={inView}
            />
            <Bar
              label="Hawker stall rent — low bid"
              display={`S$${t.rentLow}`}
              sub="/mo indicative"
              pct={(t.rentLow / MAX_RENT) * 100}
              hue="bg-chili"
              inView={inView}
            />
            <Bar
              label="Hawker stall rent — high bid"
              display={`S$${t.rentHigh.toLocaleString("en-SG")}`}
              sub="/mo indicative"
              pct={(t.rentHigh / MAX_RENT) * 100}
              hue="bg-chili/60"
              inView={inView}
            />
            <Bar
              label="Nearest node — daily footfall"
              display={`${Math.round(t.nodeDaily / 1000)}k`}
              sub="weekday est."
              pct={(t.nodeDaily / MAX_NODE) * 100}
              hue="bg-amber"
              inView={inView}
            />
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-dim border-t border-line/60 pt-4">
              ◈ Indicative bands compiled from NEA tender results &amp; data.gov.sg population datasets — verify live before bidding.
            </p>
          </div>
        </div>

        {/* rent-floor comparison strip */}
        <div ref={stripRef} className="mt-14 border border-line rounded-sm bg-panel/40 px-5 py-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fog mb-5">
            Rent-floor comparison — lowest recorded stall bids by town <span className="text-chili">(shorter = cheaper)</span>
          </p>
          <div className="space-y-2.5">
            {TOWNS.map((town, i) => (
              <button
                key={town.name}
                onClick={() => setSel(i)}
                className="w-full grid grid-cols-[110px_1fr_70px] md:grid-cols-[140px_1fr_80px] items-center gap-3 text-left group"
              >
                <span className={`font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${sel === i ? "text-amber" : "text-fog group-hover:text-mint"}`}>
                  {town.name}
                </span>
                <span className="h-4 bg-ink2 border border-line/60 rounded-[2px] overflow-hidden block">
                  <span
                    className={`bar-fill block h-full ${sel === i ? "bg-amber" : "bg-chili/70 group-hover:bg-chili"}`}
                    style={{ width: stripInView ? `${(town.rentLow / 450) * 100}%` : "0%" }}
                  />
                </span>
                <span className="font-mono text-[11px] text-mint tabular-nums">S${town.rentLow}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
