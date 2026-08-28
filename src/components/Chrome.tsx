import { TICKER } from "../data";
import { useInView, useScramble, useSGTClock } from "../hooks";

/* ================= Shuriken logo ================= */
export function Shuriken({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} shuriken`} aria-hidden="true">
      <path
        d="M16 1.5 L19.2 12.8 L30.5 16 L19.2 19.2 L16 30.5 L12.8 19.2 L1.5 16 L12.8 12.8 Z"
        fill="var(--color-chili)"
      />
      <path d="M16 8 L17.6 14.4 L24 16 L17.6 17.6 L16 24 L14.4 17.6 L8 16 L14.4 14.4 Z" fill="var(--color-ink)" />
      <circle cx="16" cy="16" r="2.6" fill="var(--color-amber)" />
    </svg>
  );
}

/* ================= Data ticker tape ================= */
export function TickerTape() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="ticker-shell bg-chili text-ink overflow-hidden border-b border-ink/40 relative z-50" role="marquee" aria-label="Live public-data ticker">
      <div className="ticker-track py-1.5">
        {items.map((t, i) => (
          <span key={i} className="inline-flex items-center font-mono text-[11px] font-semibold uppercase tracking-wider px-3 whitespace-nowrap">
            <span className="mr-3 text-ink/70">◆</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ================= Header ================= */
const NAV = [
  { label: "Desk", href: "#desk" },
  { label: "Trail", href: "#trail" },
  { label: "Board", href: "#board" },
  { label: "Ground", href: "#ground" },
  { label: "Calc", href: "#calc" },
  { label: "Moves", href: "#moves" },
];

export function Header() {
  const clock = useSGTClock();
  return (
    <header className="sticky top-0 z-50 bg-ink/90 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#desk" className="group flex items-center gap-3">
          <Shuriken />
          <span className="leading-none">
            <span className="block font-display text-lg tracking-wide text-mint group-hover:text-amber transition-colors duration-300">
              HUSTLE·INTEL
            </span>
            <span className="block font-mono text-[9px] tracking-[0.28em] text-fog uppercase mt-0.5">
              SG side-hustle ops
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog hover:text-amber transition-colors duration-200 relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-chili after:transition-all after:duration-300 hover:after:w-full"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-fog">
            <span className="w-1.5 h-1.5 rounded-full bg-jade pulse-dot" />
            <span className="text-jade">LIVE</span>
            <span className="tabular-nums text-mint">{clock}</span>
            <span className="text-dim">SGT</span>
          </span>
          <a
            href="#calc"
            className="font-mono text-[11px] uppercase tracking-widest px-3.5 py-2 border border-chili text-chili hover:bg-chili hover:text-mint transition-colors duration-300 rounded-sm"
          >
            Run numbers
          </a>
        </div>
      </div>
    </header>
  );
}

/* ================= Section heading ================= */
export function SectionHeading({
  kicker,
  title,
  intro,
  id,
}: {
  kicker: string;
  title: string;
  intro?: string;
  id?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const decoded = useScramble(title, inView);
  return (
    <div ref={ref} id={id} className="mb-10 md:mb-14 max-w-3xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-chili mb-3 flex items-center gap-3">
        <span className="inline-block w-8 h-px bg-chili" />
        {kicker}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-wide text-mint">
        {decoded}
      </h2>
      {intro && <p className="mt-5 text-fog text-base md:text-lg leading-relaxed max-w-2xl">{intro}</p>}
    </div>
  );
}

/* ================= Footer ================= */
export function Footer() {
  return (
    <footer className="border-t border-line bg-ink2 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-4">
            <Shuriken className="w-6 h-6" />
            <span className="font-display text-lg tracking-wide">HUSTLE·INTEL SG</span>
          </div>
          <p className="text-fog text-sm leading-relaxed max-w-sm">
            A recon desk for Singapore side hustles — every move on this page is traced back to
            datasets published by NEA, LTA, HDB, ACRA, SkillsFuture and STB. Read the data,
            run the numbers, move quiet.
          </p>
        </div>
        <div className="md:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber mb-4">Primary sources</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {[
              ["data.gov.sg", "https://data.gov.sg"],
              ["NEA tenders", "https://www.nea.gov.sg/corporate-functions/resources/tender-notices"],
              ["LTA DataMall", "https://datamall.lta.gov.sg"],
              ["HDB", "https://www.hdb.gov.sg"],
              ["GoBusiness", "https://www.gobusiness.gov.sg"],
              ["MySkillsFuture", "https://www.myskillsfuture.gov.sg"],
              ["ACRA", "https://www.acra.gov.sg"],
              ["STB", "https://www.stb.gov.sg"],
            ].map(([label, url]) => (
              <li key={label}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-fog hover:text-chili transition-colors duration-200"
                >
                  {label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber mb-4">Field disclaimer</p>
          <p className="text-dim text-xs leading-relaxed">
            Figures are indicative snapshots of public datasets and change monthly. This is intel,
            not financial or legal advice — always verify fees, licences and bids on official
            portals before you commit a single dollar.
          </p>
          <a
            href="#desk"
            className="inline-flex items-center gap-2 mt-6 font-mono text-[11px] uppercase tracking-widest text-mint border border-line px-3.5 py-2 hover:border-jade hover:text-jade transition-colors duration-300 rounded-sm"
          >
            ▲ Back to the desk
          </a>
        </div>
      </div>
      <div className="border-t border-line/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
            Compiled from Singapore open data · v2.6
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
            勿声张 · move in silence
          </span>
        </div>
      </div>
    </footer>
  );
}
