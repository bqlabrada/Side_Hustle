import { useMemo, useState } from "react";
import { SectionHeading } from "./Chrome";
import { useInView } from "../hooks";

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  fmt,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  fmt?: (v: number) => string;
  onChange: (v: number) => void;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-2.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">{label}</span>
        <span className="font-mono text-lg font-semibold text-mint tabular-nums">
          {fmt ? fmt(value) : value}
          {unit && <span className="text-dim text-xs ml-1">{unit}</span>}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ["--fill" as string]: `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

const money = (v: number) =>
  `S$${Math.abs(v) >= 1000 ? Math.round(v).toLocaleString("en-SG") : v % 1 === 0 ? v : v.toFixed(2)}`;

export default function Calculator() {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  const [fixed, setFixed] = useState(900); // rent + licence + misc
  const [price, setPrice] = useState(6.5);
  const [cogs, setCogs] = useState(2.4);
  const [units, setUnits] = useState(140);
  const [days, setDays] = useState(26);

  const r = useMemo(() => {
    const margin = Math.max(0, price - cogs);
    const marginPct = price > 0 ? (margin / price) * 100 : 0;
    const bePerDay = margin > 0 ? fixed / (margin * days) : Infinity;
    const monthlyNet = margin * units * days - fixed;
    const dailyNet = margin * units - fixed / days;
    const ratio = bePerDay > 0 && isFinite(bePerDay) ? units / bePerDay : 0;
    return { margin, marginPct, bePerDay, monthlyNet, dailyNet, ratio };
  }, [fixed, price, cogs, units, days]);

  const verdict =
    r.monthlyNet >= 3000
      ? { label: "FULL-STEAM PROFIT", tone: "text-jade border-jade", note: "This clears a junior executive's bonus. Scale the format to a second site." }
      : r.monthlyNet >= 1000
        ? { label: "SOLID SIDE-INCOME", tone: "text-jade border-jade", note: "Real money for night-and-weekend hours. Automate one chore, then push volume." }
        : r.monthlyNet > 0
          ? { label: "KOPI MONEY", tone: "text-amber border-amber", note: "Profitable, but thin. Reprice the anchor item or cut one fixed cost." }
          : { label: "RETHINK, NINJA", tone: "text-chili border-chili", note: "Underwater at this volume. Raise price, drop COGS, or find a cheaper battleground town." };

  const gauge = Math.min(100, r.ratio * 50); // break-even sits at 50%

  return (
    <section id="calc" className="relative py-20 md:py-28 border-t border-line/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          kicker="04 · arithmetic of the hustle"
          title="RUN THE NUMBERS"
          intro="Every move on the board dies or survives at one question: how many units a day until rent pays itself? Drag the sliders — the verdict updates instantly."
        />

        <div ref={ref} className="grid lg:grid-cols-12 gap-6">
          {/* controls */}
          <div className={`reveal ${inView ? "in" : ""} lg:col-span-5 bg-panel/60 border border-line rounded-sm p-6 md:p-8 space-y-8`} style={{ ["--rd" as string]: "0ms" }}>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-dim border-b border-line pb-3">
              Mission parameters
            </p>
            <Slider label="Monthly fixed costs (rent + licence)" value={fixed} min={0} max={6000} step={50} fmt={(v) => money(v)} onChange={setFixed} />
            <Slider label="Price per unit" value={price} min={1} max={40} step={0.5} fmt={(v) => money(v)} onChange={setPrice} />
            <Slider label="Cost per unit (ingredients / stock)" value={cogs} min={0} max={39} step={0.1} fmt={(v) => money(v)} onChange={(v) => setCogs(Math.min(v, price - 0.5 > 0 ? v : price - 0.5))} />
            <Slider label="Units sold per day" value={units} min={10} max={600} step={5} onChange={setUnits} />
            <Slider label="Operating days per month" value={days} min={4} max={30} step={1} unit="days" onChange={setDays} />
            <p className="font-mono text-[10px] text-dim leading-relaxed border-t border-line pt-4">
              ◈ Benchmark: a busy heartland hawker stall moves 120–250 plates a day; a kopi cart at an interchange can clear 200 cups before 10am.
            </p>
          </div>

          {/* results */}
          <div className={`reveal ${inView ? "in" : ""} lg:col-span-7 grid gap-4`} style={{ ["--rd" as string]: "150ms" }}>
            <div className="relative bg-ink2 border border-line rounded-sm p-6 md:p-8 overflow-hidden">
              <span className={`stamp force mb-4 ${verdict.tone.split(" ")[0].replace("text-", "")}`}>{verdict.label}</span>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">Break-even</p>
                  <p className="font-display text-5xl md:text-6xl text-mint tabular-nums mt-1 leading-none">
                    {isFinite(r.bePerDay) ? Math.ceil(r.bePerDay) : "∞"}
                    <span className="text-xl text-fog ml-2 font-body font-semibold">units/day</span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">Monthly net</p>
                  <p className={`font-display text-5xl md:text-6xl tabular-nums mt-1 leading-none ${r.monthlyNet >= 0 ? "text-jade" : "text-chili"}`}>
                    {r.monthlyNet < 0 ? "−" : ""}
                    {money(Math.abs(r.monthlyNet))}
                  </p>
                </div>
              </div>

              {/* gauge */}
              <div className="mt-8">
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-dim mb-2">
                  <span>0 units</span>
                  <span className="text-chili">▲ break-even {isFinite(r.bePerDay) ? `${Math.ceil(r.bePerDay)}/day` : "unreachable"}</span>
                  <span>{units * 2}/day</span>
                </div>
                <div className="h-5 bg-ink border border-line rounded-[2px] relative overflow-hidden">
                  <div className="bar-fill absolute inset-y-0 left-0 bg-gradient-to-r from-chili/80 via-amber to-jade" style={{ width: inView ? `${gauge}%` : "0%" }} />
                  <div className="absolute inset-y-0 left-1/2 w-px bg-chili" />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { k: "Margin per unit", v: `${r.marginPct.toFixed(0)}%`, s: money(r.margin) },
                { k: "Daily net", v: `${r.dailyNet < 0 ? "−" : ""}${money(Math.abs(r.dailyNet))}`, s: "per operating day" },
                { k: "Safety factor", v: `${r.ratio.toFixed(2)}×`, s: "volume vs break-even" },
              ].map((x) => (
                <div key={x.k} className="bg-panel/60 border border-line rounded-sm px-5 py-4 card-lift">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">{x.k}</p>
                  <p className="font-display text-3xl text-mint tabular-nums mt-1">{x.v}</p>
                  <p className="font-mono text-[10px] text-fog mt-1">{x.s}</p>
                </div>
              ))}
            </div>

            <div className={`border border-dashed rounded-sm px-5 py-4 ${verdict.tone}`}>
              <p className="text-sm leading-relaxed">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] mr-2">Field note —</span>
                {verdict.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
