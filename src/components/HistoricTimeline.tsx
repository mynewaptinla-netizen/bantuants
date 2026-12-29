import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HISTORIC_FIGURES } from "../data/historicFigures";

const MIN_YEAR = -1400;
const MAX_YEAR = 2020;
const TRACK_PX = 6000;
// Negative years are BCE; year 0 is shown as "0".
const fmtYear = (y: number) => (y < 0 ? `${-y} BCE` : `${y}`);
const LABEL_W = 190;
const BASELINE = 104;
const LANE_GAP = 46;

// Assign each figure a lane so labels never overlap on the track.
const assignLanes = (figs: typeof HISTORIC_FIGURES) => {
  const sorted = [...figs].sort((a, b) => a.startYear - b.startYear);
  const laneEnds: number[] = [];
  const map: Record<string, number> = {};
  for (const f of sorted) {
    const x = (yearToPct(f.startYear) / 100) * TRACK_PX;
    let lane = laneEnds.findIndex((end) => end + 12 <= x);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(0);
    }
    laneEnds[lane] = x + LABEL_W;
    map[f.id] = lane;
  }
  return map;
};
const yearToPct = (y: number) => ((y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
const TICKS = [-1000, -500, 0, 500, 1000, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000];

export const HistoricTimeline: React.FC = () => {
  const [index, setIndex] = useState(0);
  const figures = HISTORIC_FIGURES;
  const figure = figures[index];
  const dragStart = useRef<number | null>(null);
  const lanes = assignLanes(figures);

  const go = (i: number) => setIndex(Math.max(0, Math.min(figures.length - 1, i)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => Math.min(figures.length - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [figures.length]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="text-white">
      {/* Sliding timeline */}
      <div
        className="relative h-64 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (dragStart.current = null)}
        role="group"
        aria-label="Historic timeline. Use arrow keys or drag to move."
      >
        {/* Centre cursor */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-amber-200/80" />

        <div
          className="absolute top-0 h-full transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)]"
          style={{
            width: TRACK_PX,
            left: "50%",
            transform: `translateX(${-((yearToPct(figure.startYear) / 100) * TRACK_PX)}px)`,
          }}
        >
          {/* Baseline */}
          <div className="absolute left-0 right-0 h-px bg-white/20" style={{ top: BASELINE }} />

          {/* Century ticks, above the line */}
          {TICKS.map((y) => (
            <div
              key={y}
              className="absolute"
              style={{ left: `${yearToPct(y)}%`, top: BASELINE }}
            >
              <div className="absolute bottom-0 left-0 h-3 w-px -translate-x-1/2 bg-white/30" />
              <p className="absolute bottom-4 left-0 -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] text-white/40">
                {y}
              </p>
            </div>
          ))}

          {/* Figures: marker on the line, name and years on their own lane */}
          {figures.map((f, i) => {
            const active = i === index;
            const lane = lanes[f.id] ?? 0;
            const barPx = ((f.endYear - f.startYear) / (MAX_YEAR - MIN_YEAR)) * TRACK_PX;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => go(i)}
                className="absolute text-left"
                style={{ left: `${yearToPct(f.startYear)}%`, top: BASELINE }}
                aria-pressed={active}
              >
                <span
                  className="absolute left-0 top-0 block h-px -translate-y-1/2 bg-amber-200/70 transition-opacity duration-700"
                  style={{ width: `${barPx}px`, opacity: active ? 1 : 0.35 }}
                />
                <span className="absolute left-0 top-0 block h-3 w-px -translate-y-1/2 bg-amber-200" />
                <span
                  className="absolute left-2 whitespace-nowrap"
                  style={{ top: 14 + lane * LANE_GAP }}
                >
                  <span
                    className={`block font-sans text-sm uppercase tracking-[0.12em] transition-colors ${
                      active ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    {f.name}
                  </span>
                  <span className="block font-mono text-[10px] text-white/40">
                    {fmtYear(f.startYear)}–{fmtYear(f.endYear)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Factual card */}
      <article
        key={figure.id}
        className="mx-auto mt-10 grid max-w-4xl gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-[1fr_1.4fr] md:p-10"
        style={{ animation: "bant-rise .7s cubic-bezier(.2,.7,.2,1) both" }}
      >
        <div>
          {figure.image && (
            <img
              src={figure.image}
              alt={figure.name}
              loading="lazy"
              className="mb-6 aspect-[3/4] w-full rounded-xl border border-white/10 object-cover"
            />
          )}
          <p className="font-mono text-[11px] tracking-[0.2em] text-amber-200/80 uppercase">
            {figure.region}
          </p>
          <h3 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.02em] uppercase">
            {figure.name}
          </h3>
          <p className="mt-2 font-display text-lg italic text-white/65">{figure.role}</p>
          <p className="mt-4 font-mono text-xs text-white/45">
            {fmtYear(figure.startYear)} – {fmtYear(figure.endYear)}
          </p>
        </div>
        <ul className="space-y-4 self-center text-sm leading-relaxed text-white/75">
          {figure.facts.map((fact) => (
            <li key={fact} className="flex gap-3">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-200" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </article>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous figure"
          className="rounded-full border border-white/25 p-3 transition hover:border-white disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="min-w-[4rem] text-center font-mono text-[11px] tracking-[0.2em] text-white/50">
          {String(index + 1).padStart(2, "0")} / {String(figures.length).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === figures.length - 1}
          aria-label="Next figure"
          className="rounded-full border border-white/25 p-3 transition hover:border-white disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
