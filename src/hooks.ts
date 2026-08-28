import { useEffect, useRef, useState } from "react";

/* ---------- prefers-reduced-motion ---------- */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* ---------- in-view observer ---------- */
export function useInView<T extends HTMLElement>(
  threshold = 0.2,
  once = true
): [React.MutableRefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            if (once) obs.unobserve(e.target);
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, once]);
  return [ref, inView];
}

/* ---------- scramble decode ---------- */
const GLYPHS = "▓▒░#$%&SG<>/\\*";
export function useScramble(text: string, active: boolean, speed = 28): string {
  const reduced = usePrefersReducedMotion();
  const [out, setOut] = useState(active ? "" : text);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setOut(text);
      return;
    }
    let frame = 0;
    let revealed = 0;
    const id = window.setInterval(() => {
      frame++;
      if (frame % 2 === 0) revealed = Math.min(text.length, revealed + 1);
      const next = text
        .split("")
        .map((c, i) => {
          if (c === " " || c === "\n") return c;
          if (i < revealed) return c;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setOut(next);
      if (revealed >= text.length) {
        setOut(text);
        window.clearInterval(id);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, active, reduced, speed]);
  return active || reduced ? out : text.replace(/./g, " ");
}

/* ---------- count up ---------- */
export function useCountUp(target: number, active: boolean, duration = 1300): number {
  const reduced = usePrefersReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration, reduced]);
  return active ? val : 0;
}

/* ---------- Singapore clock ---------- */
export function useSGTClock(): string {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-SG", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Singapore",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/* ---------- typed scan console ---------- */
export function useTypedLines(lines: string[], active: boolean): string[] {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState<string[]>([]);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setShown(lines);
      return;
    }
    let li = 0;
    let ci = 0;
    let cancelled = false;
    const buffer: string[] = [];
    let timer = 0;
    const step = () => {
      if (cancelled) return;
      if (li >= lines.length) {
        // loop: reset after a pause
        timer = window.setTimeout(() => {
          buffer.length = 0;
          li = 0;
          ci = 0;
          setShown([]);
          timer = window.setTimeout(step, 400);
        }, 5200);
        return;
      }
      const line = lines[li];
      ci += 2;
      if (ci >= line.length) {
        buffer.push(line);
        setShown([...buffer]);
        li++;
        ci = 0;
        timer = window.setTimeout(step, 550);
      } else {
        setShown([...buffer, line.slice(0, ci)]);
        timer = window.setTimeout(step, 22);
      }
    };
    timer = window.setTimeout(step, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lines, active, reduced]);
  return reduced && !active ? lines : shown;
}
