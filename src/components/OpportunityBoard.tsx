import { useMemo, useState } from "react";
import { CATEGORIES, HUSTLES, type Hustle } from "../data";
import { useInView } from "../hooks";
import { SectionHeading } from "./Chrome";

const HUE_TEXT: Record<string, string> = {
  chili: "text-chili",
  amber: "text-amber",
  jade: "text-jade",
};
const HUE_BORDER: Record<string, string> = {
  chili: "border-chili",
  amber: "border-amber",
  jade: "border-jade",
};
const TIER_STYLE: Record<string, string> = {
  S: "bg-chili text-mint",
  A: "bg-amber text-ink",
  B: "bg-panel2 text-amber border border-line",
};

function Meter({ label, value, hue }: { label: string; value: number; hue: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim w-16">{label}</span>
      <div className="flex gap-1 flex-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <span
            key={s}
            className={`seg h-2 flex-1 rounded-[1px] ${
              s <= value
                ? `lit ${hue === "chili" ? "bg-chili" : hue === "jade" ? "bg-jade" : "bg-amber"}`
                : "bg-line"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function HustleCard({ h, index }: { h: Hustle; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.12);
  const [open, setOpen] = useState(false);
  const featured = h.featured;

  return (
    <article
      ref={ref}
      style={{ ["--rd" as string]: `${(index % 3) * 110}ms` }}
      className={`reveal ${inView ? "in" : ""} card-lift group relative bg-panel/70 border border-line rounded-sm flex flex-col ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <span className={`stamp ${open ? "on" : ""}`}>{h.tier}-tier intel</span>

      {/* header */}
      <div className={`px-6 pt-6 ${featured ? "lg:pr-40" : "pr-16"}`}>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className={`font-display text-sm px-2.5 py-0.5 rounded-[2px] ${TIER_STYLE[h.tier]}`}>
            {h.tier}
          </span>
          {h.categories.map((c) => (
            <span key={c} className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog border border-line px-2 py-0.5 rounded-[2px]">
              {c}
            </span>
          ))}
          <span className={`ml-auto font-mono text-[10px] uppercase tracking-[0.18em] ${HUE_TEXT[h.hue]}`}>
            first sale: {h.timeToFirst}
          </span>
        </div>

        <div className={featured ? "grid lg:grid-cols-2 gap-6" : ""}>
          <div>
            <h3 className={`font-display tracking-wide text-mint leading-none ${featured ? "text-4xl md:text-5xl" : "text-3xl"}`}>
              {h.name}
            </h3>
            <p className="mt-3 text-fog text-sm leading-relaxed">{h.tagline}</p>
          </div>

          {/* stats */}
          <div className="grid grid-cols-3 gap-px bg-line/60 border border-line/60 rounded-[2px] overflow-hidden mt-5 lg:mt-0">
            {[
              { k: "Startup", v: h.startup },
              { k: "Monthly", v: h.monthly },
              { k: "Upside", v: h.upside },
            ].map((s) => (
              <div key={s.k} className="bg-ink2 px-3 py-3">
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">{s.k}</div>
                <div className={`font-mono text-[12px] font-semibold mt-1 leading-snug ${HUE_TEXT[h.hue]}`}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* meters */}
      <div className="px-6 mt-5 space-y-2">
        <Meter label="Capital" value={h.capital} hue={h.hue} />
        <Meter label="Effort" value={h.effort} hue={h.hue} />
        <Meter label="Stealth" value={h.stealth} hue={h.hue} />
      </div>

      {/* intel */}
      <div className={`mx-6 mt-5 border-l-2 ${HUE_BORDER[h.hue]} bg-ink/50 px-4 py-3`}>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim mb-1.5">Public-data intel</p>
        <p className="text-sm text-mint/90 leading-relaxed">{h.intel}</p>
        <a
          href={h.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-2 font-mono text-[11px] text-fog hover:text-amber transition-colors duration-200"
        >
          ▸ verify: {h.source} ↗
        </a>
      </div>

      {/* playbook */}
      <div className="mt-auto px-6 pb-6 pt-5">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="w-full flex items-center justify-between border border-line rounded-sm px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mint hover:border-chili hover:text-chili transition-colors duration-300"
        >
          <span>Playbook · 3 ninja moves</span>
          <span className={`transition-transform duration-300 ${open ? "rotate-180 text-chili" : ""}`}>▾</span>
        </button>
        <div
          className="grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <ol className="mt-4 space-y-4">
              {h.playbook.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className={`font-display text-2xl leading-none ${HUE_TEXT[h.hue]}`}>{i + 1}</span>
                  <div>
                    <p className="font-semibold text-mint text-sm">{p.title}</p>
                    <p className="text-fog text-[13px] leading-relaxed mt-1">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function OpportunityBoard() {
  const [cat, setCat] = useState("All");
  const filtered = useMemo(
    () => (cat === "All" ? HUSTLES : HUSTLES.filter((h) => h.categories.includes(cat))),
    [cat]
  );

  return (
    <section id="board" className="relative py-20 md:py-28 border-t border-line/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          kicker="02 · the board"
          title="OPPORTUNITY BOARD"
          intro="Seven hustles, each one traced to a public dataset. Filter by your appetite — then open the playbook and execute in silence."
        />

        {/* filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`font-mono text-[11px] uppercase tracking-[0.16em] px-4 py-2 rounded-sm border transition-all duration-300 ${
                cat === c
                  ? "bg-chili border-chili text-mint shadow-[0_0_20px_rgba(255,75,51,0.35)]"
                  : "border-line text-fog hover:border-amber hover:text-amber"
              }`}
            >
              {c}
            </button>
          ))}
          <span className="ml-auto font-mono text-[11px] text-dim uppercase tracking-[0.15em]">
            {filtered.length} move{filtered.length !== 1 && "s"} on the board
          </span>
        </div>

        <div key={cat} className="grid lg:grid-cols-2 gap-6">
          {filtered.map((h, i) => (
            <HustleCard key={h.id} h={h} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
