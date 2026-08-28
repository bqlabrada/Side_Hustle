import { SCAN_LINES } from "../data";
import { useCountUp, useInView, useScramble, useTypedLines } from "../hooks";

const HAWKER_IMG =
  "https://image.qwenlm.ai/generated-images/89aefdaa-8b2d-43ae-b3a0-017b8a91d664/_result.png";

function StatChip({
  value,
  suffix,
  label,
  src,
  delay,
  tone,
}: {
  value: number;
  suffix?: string;
  label: string;
  src: string;
  delay: number;
  tone: "chili" | "amber" | "jade";
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const n = useCountUp(value, inView, 1400);
  const tones = {
    chili: "border-chili/50 text-chili",
    amber: "border-amber/50 text-amber",
    jade: "border-jade/50 text-jade",
  } as const;
  return (
    <div
      ref={ref}
      style={{ ["--rd" as string]: `${delay}ms` }}
      className={`reveal ${inView ? "in" : ""} card-lift bg-panel/85 border border-line rounded-sm px-5 py-4 backdrop-blur-sm`}
    >
      <div className={`font-display text-3xl md:text-4xl tracking-wide tabular-nums ${tones[tone].split(" ")[1]}`}>
        {value >= 1000
          ? Math.round(n).toLocaleString("en-SG")
          : Number.isInteger(value)
            ? Math.round(n)
            : n.toFixed(1)}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-mint font-semibold">{label}</div>
      <div className={`mt-1 font-mono text-[10px] uppercase tracking-[0.18em] border-t pt-1.5 ${tones[tone]}`}>
        {src}
      </div>
    </div>
  );
}

function ScanConsole() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const lines = useTypedLines(SCAN_LINES, inView);
  return (
    <div
      ref={ref}
      className="bg-ink/90 border border-line rounded-sm font-mono text-[12px] leading-relaxed shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-line bg-panel/60">
        <span className="w-2.5 h-2.5 rounded-full bg-chili" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber" />
        <span className="w-2.5 h-2.5 rounded-full bg-jade" />
        <span className="ml-3 text-[10px] uppercase tracking-[0.25em] text-dim">recon://public-data.sg</span>
      </div>
      <div className="px-4 py-4 h-[168px] overflow-hidden flex flex-col justify-end">
        {lines.map((l, i) => (
          <div key={i} className={i === lines.length - 1 ? "text-jade" : "text-fog"}>
            {l}
            {i === lines.length - 1 && <span className="blink text-jade">▌</span>}
          </div>
        ))}
        {lines.length === 0 && <span className="blink text-jade">▌</span>}
      </div>
    </div>
  );
}

export default function IntelDesk() {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  const line1 = useScramble("HUSTLE LIKE", inView, 26);
  const line2 = useScramble("A NINJA.", inView, 30);

  return (
    <section id="desk" className="relative overflow-hidden">
      {/* atmosphere */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 kenburns bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url(${HAWKER_IMG}), radial-gradient(900px 500px at 75% 20%, rgba(255,75,51,0.18), transparent 60%)`,
            backgroundColor: "#0e2523",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink/40" />
      </div>
      <div className="absolute inset-0 grid-lines pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 md:pt-24 pb-20 md:pb-28 grid lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        {/* left: the declaration */}
        <div className="lg:col-span-7">
          <p className="reveal in font-mono text-[11px] sm:text-xs uppercase tracking-[0.32em] text-amber mb-6 flex items-center gap-3">
            <span className="inline-block w-10 h-px bg-amber" />
            Public-data recon · Singapore · 7 agencies scanned
          </p>

          <h1 className="font-display leading-[0.9] tracking-wide select-none">
            <span className="block text-[17vw] sm:text-7xl md:text-8xl xl:text-[7.2rem] text-mint">
              {line1}
            </span>
            <span className="block text-[17vw] sm:text-7xl md:text-8xl xl:text-[7.2rem] text-stroke-amber">
              {line2}
            </span>
          </h1>

          <p
            className={`reveal ${inView ? "in" : ""} mt-7 max-w-xl text-fog text-base md:text-lg leading-relaxed`}
            style={{ ["--rd" as string]: "150ms" }}
          >
            We crawled the open corners of the Singapore web — NEA stall tenders with{" "}
            <span className="text-mint font-semibold">no minimum rent</span>, LTA crowds of{" "}
            <span className="text-mint font-semibold">3.4M daily rail trips</span>, HDB towns of{" "}
            <span className="text-mint font-semibold">270k residents</span>, and unclaimed{" "}
            <span className="text-mint font-semibold">SkillsFuture credits</span> — then compiled
            what we found into side-hustle ninja moves you can execute this month.
          </p>

          <div className={`reveal ${inView ? "in" : ""} mt-8 flex flex-wrap items-center gap-4`} style={{ ["--rd" as string]: "280ms" }}>
            <a
              href="#board"
              className="group inline-flex items-center gap-3 bg-chili text-mint font-mono text-xs uppercase tracking-[0.2em] px-6 py-3.5 rounded-sm hover:bg-amber hover:text-ink transition-colors duration-300"
            >
              Scan the opportunity board
              <span className="transition-transform duration-300 group-hover:translate-y-1">▼</span>
            </a>
            <a
              href="#trail"
              className="inline-flex items-center gap-3 border border-line text-fog font-mono text-xs uppercase tracking-[0.2em] px-6 py-3.5 rounded-sm hover:border-jade hover:text-jade transition-colors duration-300"
            >
              Follow the data trail →
            </a>
          </div>

          <div className={`reveal ${inView ? "in" : ""} mt-10`} style={{ ["--rd" as string]: "400ms" }}>
            <ScanConsole />
          </div>
        </div>

        {/* right: stat dossier */}
        <div className="lg:col-span-5 lg:pt-10 grid gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-dim mb-1 lg:text-right">
            // field intel, live-counted
          </p>
          <StatChip
            value={3912}
            suffix="+"
            label="Public datasets scanned on data.gov.sg"
            src="src · data.gov.sg"
            delay={0}
            tone="amber"
          />
          <StatChip
            value={113}
            label="Hawker centres mapped island-wide"
            src="src · NEA / data.gov.sg"
            delay={120}
            tone="chili"
          />
          <div className="lg:translate-x-6">
            <StatChip
              value={3.4}
              suffix="M"
              label="Daily MRT trips — your customer river"
              src="src · LTA 2024 ridership"
              delay={240}
              tone="jade"
            />
          </div>
          <div className="lg:-translate-x-2">
            <StatChip
              value={4500}
              label="Max S$ in SkillsFuture credits (25+ base, 40+ Level-Up)"
              src="src · SkillsFuture"
              delay={360}
              tone="amber"
            />
          </div>
          <div className="flex items-center gap-3 mt-2 lg:justify-end">
            <span className="stamp force">no paywall</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              every figure below traces to a public source
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
