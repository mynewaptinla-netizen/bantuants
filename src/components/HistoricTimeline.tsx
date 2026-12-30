import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  HISTORIC_EVENTS,
  HISTORIC_FIGURES,
  HistoricEvent,
  HistoricFigure,
} from "../data/historicFigures";

const MIN_YEAR = -1400;
const MAX_YEAR = 2020;
const TRACK_PX = 6200;
const LABEL_W = 186;
const BASELINE = 122;
const LANE_GAP = 44;

const fmtYear = (y: number) => (y < 0 ? `${-y} BCE` : `${y}`);
const yearToPct = (y: number) => ((y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
const yearToPx = (y: number) => (yearToPct(y) / 100) * TRACK_PX;

const TICKS = [-1200, -900, -600, -300, 0, 300, 600, 900, 1200, 1400, 1500, 1600, 1700, 1800, 1900, 2000];

const assignLanes = (figs: HistoricFigure[]) => {
  const laneEnds: number[] = [];
  const map: Record<string, number> = {};
  for (const f of figs) {
    const x = yearToPx(f.startYear);
    let lane = laneEnds.findIndex((end) => end + 16 <= x);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(0);
    }
    laneEnds[lane] = x + LABEL_W;
    map[f.id] = lane;
  }
  return map;
};

// Stagger subtle milestone labels above the baseline so they never collide.
const assignEventLanes = (events: HistoricEvent[]) => {
  const laneEnds: number[] = [];
  const map: Record<string, number> = {};
  for (const ev of events) {
    const x = yearToPx(ev.year);
    let lane = laneEnds.findIndex((end) => end + 12 <= x);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(0);
    }
    laneEnds[lane] = x + 152;
    map[ev.id] = lane;
  }
  return map;
};

export const HistoricTimeline: React.FC = () => {
  const figures = useMemo(
    () => [...HISTORIC_FIGURES].sort((a, b) => a.startYear - b.startYear),
    []
  );
  const events = useMemo(
    () => [...HISTORIC_EVENTS].sort((a, b) => a.year - b.year),
    []
  );

  // Group subtle historical events sitting between consecutive figures in the swipeable filmstrip.
  const eventsBetween = useMemo(() => {
    const groups: HistoricEvent[][] = [];
    for (let i = 0; i < figures.length - 1; i++) {
      const a = figures[i].startYear;
      const b = figures[i + 1].startYear;
      groups.push(events.filter((ev) => ev.year > a && ev.year <= b));
    }
    return groups;
  }, [figures, events]);

  // Events occurring after the final featured figure
  const trailingEvents = useMemo(() => {
    const last = figures[figures.length - 1]?.startYear ?? MAX_YEAR;
    return events.filter((ev) => ev.year > last);
  }, [figures, events]);

  const [index, setIndex] = useState(0);
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDraggingTrack, setIsDraggingTrack] = useState(false);

  const dragStartRef = useRef<{ x: number; startTrackX: number; lastX: number; time: number } | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollSyncLockRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);
  const wheelAccumRef = useRef(0);
  const wheelTimerRef = useRef<number | null>(null);

  const lanes = useMemo(() => assignLanes(figures), [figures]);
  const eventLanes = useMemo(() => assignEventLanes(events), [events]);

  const figure = figures[index];
  const baseTrackX = -yearToPx(figure.startYear);
  const currentTrackX = baseTrackX + dragOffsetPx;

  const activeEvent = useMemo(
    () => (activeEventId ? events.find((e) => e.id === activeEventId) ?? null : null),
    [activeEventId, events]
  );

  const scrollCardIntoView = useCallback((i: number, smooth = true) => {
    const rail = railRef.current;
    const card = cardRefs.current[i];
    if (!rail || !card) return;
    scrollSyncLockRef.current = true;
    const targetLeft = card.offsetLeft - (rail.clientWidth - card.clientWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? "smooth" : "auto",
    });
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      scrollSyncLockRef.current = false;
    }, 520);
  }, []);

  const go = useCallback(
    (next: number, smooth = true) => {
      const clamped = Math.max(0, Math.min(figures.length - 1, next));
      setIndex(clamped);
      scrollCardIntoView(clamped, smooth);
    },
    [figures.length, scrollCardIntoView]
  );

  // Align initial active card gently on mount
  useEffect(() => {
    scrollCardIntoView(0, false);
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
    };
  }, [scrollCardIntoView]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  // Live swipe/drag on the upper chronological ruler
  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingTrack(true);
    setDragOffsetPx(0);
    dragStartRef.current = {
      x: e.clientX,
      startTrackX: baseTrackX,
      lastX: e.clientX,
      time: performance.now(),
    };
  };

  const onTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    dragStartRef.current.lastX = e.clientX;
    setDragOffsetPx(dx);
  };

  const finishTrackDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const { x, startTrackX, time } = dragStartRef.current;
    const dx = e.clientX - x;
    const dt = Math.max(16, performance.now() - time);
    const velocity = dx / dt; // px/ms

    dragStartRef.current = null;
    setIsDraggingTrack(false);
    setDragOffsetPx(0);

    // Quick flick steps cleanly forward/back; deliberate drag snaps to nearest figure year
    if (Math.abs(velocity) > 0.45 && Math.abs(dx) > 28) {
      go(index + (dx < 0 ? 1 : -1));
      return;
    }

    if (Math.abs(dx) > 12) {
      const projectedTrackX = startTrackX + dx;
      let nearestIdx = index;
      let bestDist = Infinity;
      for (let i = 0; i < figures.length; i++) {
        const fx = -yearToPx(figures[i].startYear);
        const d = Math.abs(fx - projectedTrackX);
        if (d < bestDist) {
          bestDist = d;
          nearestIdx = i;
        }
      }
      if (nearestIdx === index && Math.abs(dx) > 55) {
        go(index + (dx < 0 ? 1 : -1));
      } else {
        go(nearestIdx);
      }
    }
  };

  // Horizontal trackpad / mouse-wheel swipe support on upper ruler
  const onTrackWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    wheelAccumRef.current += e.deltaX;
    if (Math.abs(wheelAccumRef.current) > 85) {
      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      go(index + dir);
    }
    if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
    wheelTimerRef.current = window.setTimeout(() => {
      wheelAccumRef.current = 0;
    }, 180);
  };

  // Bidirectional sync when the user swipes/scrolls the portrait card filmstrip directly
  const onRailScroll = () => {
    if (scrollSyncLockRef.current) return;
    const rail = railRef.current;
    if (!rail) return;
    const center = rail.scrollLeft + rail.clientWidth / 2;
    let bestIdx = index;
    let bestDist = Infinity;
    for (let i = 0; i < cardRefs.current.length; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const d = Math.abs(cardCenter - center);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    if (bestIdx !== index) {
      setIndex(bestIdx);
    }
  };

  const selectMilestone = (ev: HistoricEvent) => {
    setActiveEventId((prev) => (prev === ev.id ? null : ev.id));
    // Glide gently to the figure nearest this milestone
    let nearestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < figures.length; i++) {
      const d = Math.abs(figures[i].startYear - ev.year);
      if (d < bestDist) {
        bestDist = d;
        nearestIdx = i;
      }
    }
    go(nearestIdx);
  };

  return (
    <div className="text-white">
      {/* Upper Chronological Ruler (supports live drag, touch swipe, and horizontal trackpad scroll) */}
      <div
        className="relative h-72 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
        onPointerDown={onTrackPointerDown}
        onPointerMove={onTrackPointerMove}
        onPointerUp={finishTrackDrag}
        onPointerCancel={finishTrackDrag}
        onWheel={onTrackWheel}
        role="group"
        aria-label="Historic timeline. Swipe, drag, scroll horizontally, or use arrow keys to move."
      >
        {/* Subtle edge fades so entering/leaving eras glide softly out of shadow */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-black to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-black to-transparent sm:w-28" />

        {/* Centre hairline marker */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-amber-200/75" />

        <div
          className={`absolute top-0 h-full will-change-transform ${
            isDraggingTrack
              ? ""
              : "transition-transform duration-[720ms] ease-[cubic-bezier(.2,.7,.2,1)]"
          }`}
          style={{
            width: TRACK_PX,
            left: "50%",
            transform: `translate3d(${currentTrackX}px, 0, 0)`,
          }}
        >
          {/* Baseline */}
          <div className="absolute left-0 right-0 h-px bg-white/18" style={{ top: BASELINE }} />

          {/* Century ticks (quiet reference points above the line) */}
          {TICKS.map((y) => (
            <div
              key={y}
              className="pointer-events-none absolute"
              style={{ left: `${yearToPct(y)}%`, top: BASELINE }}
            >
              <div className="absolute bottom-0 left-0 h-2.5 w-px -translate-x-1/2 bg-white/22" />
              <p className="absolute bottom-3.5 left-0 -translate-x-1/2 font-mono text-[9px] tracking-[0.18em] text-white/30">
                {y < 0 ? `${-y}B` : y}
              </p>
            </div>
          ))}

          {/* Quiet Historical Events plotted gently above the baseline */}
          {events.map((ev) => {
            const lane = eventLanes[ev.id] ?? 0;
            const isSelected = activeEventId === ev.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => selectMilestone(ev)}
                className="group absolute text-left focus-visible:outline-none"
                style={{ left: `${yearToPct(ev.year)}%`, top: BASELINE }}
                title={`${fmtYear(ev.year)} · ${ev.title}: ${ev.detail}`}
              >
                <span
                  className={`absolute bottom-0 left-0 block w-px -translate-x-1/2 transition-colors ${
                    isSelected
                      ? "h-8 bg-emerald-300/80"
                      : "h-4 bg-white/20 group-hover:bg-emerald-300/60"
                  }`}
                />
                <span
                  className={`absolute left-1.5 whitespace-nowrap font-mono text-[9px] tracking-[0.06em] transition-colors ${
                    isSelected
                      ? "text-emerald-200/95"
                      : "text-white/34 group-hover:text-white/75"
                  }`}
                  style={{ bottom: 26 + Math.min(lane, 2) * 20 }}
                >
                  {fmtYear(ev.year)} · {ev.title}
                </span>
              </button>
            );
          })}

          {/* Featured Historic Figures below the baseline */}
          {figures.map((f, i) => {
            const active = i === index;
            const lane = lanes[f.id] ?? 0;
            const barPx = Math.max(8, ((f.endYear - f.startYear) / (MAX_YEAR - MIN_YEAR)) * TRACK_PX);
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => go(i)}
                className="absolute text-left focus-visible:outline-none"
                style={{ left: `${yearToPct(f.startYear)}%`, top: BASELINE }}
                aria-pressed={active}
              >
                <span
                  className="absolute left-0 top-0 block h-px -translate-y-1/2 bg-amber-200/75 transition-opacity duration-500"
                  style={{ width: `${barPx}px`, opacity: active ? 1 : 0.3 }}
                />
                <span
                  className={`absolute left-0 top-0 block w-px -translate-y-1/2 transition-all ${
                    active ? "h-4 bg-amber-200" : "h-3 bg-amber-200/70"
                  }`}
                />
                <span
                  className="absolute left-2 whitespace-nowrap"
                  style={{ top: 14 + lane * LANE_GAP }}
                >
                  <span
                    className={`block font-sans text-xs font-medium tracking-[0.12em] uppercase transition-colors sm:text-sm ${
                      active ? "text-white" : "text-white/42 hover:text-white/80"
                    }`}
                  >
                    {f.name}
                  </span>
                  <span className="block font-mono text-[10px] text-white/38 tabular-nums">
                    {fmtYear(f.startYear)}–{fmtYear(f.endYear)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle caption when a milestone tick is tapped */}
      <div className="mx-auto flex min-h-[28px] max-w-3xl items-center justify-center px-6 text-center">
        {activeEvent ? (
          <p className="font-mono text-[11px] leading-relaxed text-emerald-200/80">
            <span>{fmtYear(activeEvent.year)}</span>
            <span aria-hidden="true" className="mx-2 text-white/25">·</span>
            <span className="font-medium text-white/85">{activeEvent.title}</span>
            <span aria-hidden="true" className="mx-2 text-white/25">—</span>
            <span className="text-white/55">{activeEvent.detail}</span>
          </p>
        ) : (
          <p className="font-mono text-[10px] tracking-[0.16em] text-white/35 uppercase">
            Swipe or drag back and forth across the eras
          </p>
        )}
      </div>

      {/* Swipeable Portrait Filmstrip with Quiet Historic Era Context Between Cards */}
      <div className="relative mt-6">
        <div
          ref={railRef}
          onScroll={onRailScroll}
          className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-[max(1.5rem,calc(50%-min(42vw,420px)))] pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {figures.map((f, i) => {
            const active = i === index;
            const gapEvents = i < figures.length - 1 ? eventsBetween[i] : trailingEvents;
            return (
              <React.Fragment key={f.id}>
                {/* Featured Figure Card */}
                <article
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  onClick={() => {
                    if (!active) go(i);
                  }}
                  className={`grid w-[84vw] max-w-[820px] shrink-0 snap-center gap-7 rounded-2xl border p-6 transition-all duration-500 sm:p-8 md:grid-cols-[minmax(220px,0.9fr)_1.4fr] md:p-9 ${
                    active
                      ? "border-white/18 bg-white/[0.045] opacity-100"
                      : "cursor-pointer border-white/8 bg-white/[0.02] opacity-50 hover:opacity-75"
                  }`}
                >
                  <div>
                    {f.image && (
                      <img
                        src={f.image}
                        alt={f.name}
                        loading="lazy"
                        draggable={false}
                        className="mb-5 aspect-[3/4] w-full rounded-xl border border-white/10 object-cover object-top"
                      />
                    )}
                    <p className="font-mono text-[11px] tracking-[0.18em] text-amber-200/80 uppercase">
                      {f.region}
                    </p>
                    <h3 className="mt-2 font-sans text-2xl font-semibold tracking-[-0.02em] uppercase sm:text-3xl">
                      {f.name}
                    </h3>
                    <p className="mt-1.5 font-display text-base italic text-white/65 sm:text-lg">
                      {f.role}
                    </p>
                    <p className="mt-3 font-mono text-xs text-white/45 tabular-nums">
                      {fmtYear(f.startYear)} – {fmtYear(f.endYear)}
                    </p>
                  </div>

                  <ul className="space-y-4 self-center text-sm leading-relaxed text-white/76">
                    {f.facts.map((fact) => (
                      <li key={fact} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-200/85" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                {/* Quiet inline historic milestone bridge between figures (adds depth without overshadowing) */}
                {gapEvents.length > 0 && (
                  <aside
                    aria-label="Meanwhile in history"
                    className="flex w-44 shrink-0 flex-col justify-center gap-5 border-l border-white/10 px-4 py-6 sm:w-52 sm:px-5"
                  >
                    <p className="font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase">
                      Meanwhile
                    </p>
                    {gapEvents.slice(0, 3).map((ev) => (
                      <div key={ev.id} className="space-y-1">
                        <p className="font-mono text-[10px] text-emerald-300/70 tabular-nums">
                          {fmtYear(ev.year)}
                          <span aria-hidden="true" className="mx-1.5 text-white/20">·</span>
                          <span className="text-white/35">{ev.region}</span>
                        </p>
                        <p className="font-sans text-xs font-medium leading-snug text-white/65">
                          {ev.title}
                        </p>
                        <p className="text-[11px] leading-relaxed text-white/40">
                          {ev.detail}
                        </p>
                      </div>
                    ))}
                  </aside>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous figure"
          className="rounded-full border border-white/25 p-3 transition hover:border-white disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="min-w-[4.5rem] text-center font-mono text-[11px] tracking-[0.2em] text-white/50 tabular-nums">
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
