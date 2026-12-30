import { useEffect, useRef, useState } from "react";

// Travel Club destinations, plotted on a simple grid (not a true map projection).
const STOPS: { name: string; x: number; y: number; left?: boolean }[] = [
  { name: "Dakar", x: 91, y: 329 },
  { name: "Accra", x: 298, y: 448 },
  { name: "Addis Ababa", x: 764, y: 403, left: true },
  { name: "Johannesburg", x: 636, y: 858, left: true },
];

const PATH = "M91 329 C 180 380, 240 470, 298 448 S 600 300, 764 403 S 640 700, 636 858";

export const RouteMap: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(1200);

  useEffect(() => {
    const measured = pathRef.current?.getTotalLength?.();
    if (typeof measured === "number" && Number.isFinite(measured) && measured > 0) {
      setPathLength(measured);
    }

    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = rect.height + window.innerHeight * 0.6;
      if (!Number.isFinite(span) || span <= 0) {
        setProgress(0);
        return;
      }
      const raw = (window.innerHeight - rect.top) / span;
      setProgress(Number.isFinite(raw) ? Math.min(1, Math.max(0, raw)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const shown = reduced ? 1 : Number.isFinite(progress) ? progress : 0;
  const length = Number.isFinite(pathLength) && pathLength > 0 ? pathLength : 1200;
  const dashOffset = Math.max(0, length * (1 - shown));

  return (
    <div ref={wrapRef} className="mx-auto w-full max-w-md">
      <svg viewBox="0 0 900 900" className="w-full" role="img" aria-label="Travel Club route map">
        <path d={PATH} fill="none" stroke={dark ? "#3f3f46" : "#d6d3d1"} strokeWidth={3} strokeDasharray="6 10" />
        <path
          ref={pathRef}
          d={PATH}
          fill="none"
          stroke="#047857"
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={dashOffset}
        />
        {STOPS.map((s, i) => {
          const lit = shown > i / (STOPS.length + 0.5);
          return (
            <g key={s.name} opacity={lit ? 1 : 0.3} style={{ transition: "opacity .5s ease" }}>
              <circle cx={s.x} cy={s.y} r={14} fill={lit ? (dark ? "#fcd34d" : "#047857") : dark ? "#3f3f46" : "#d6d3d1"} />
              <text
                x={s.left ? s.x - 24 : s.x + 24}
                y={s.y + 6}
                textAnchor={s.left ? "end" : "start"}
                fontFamily="ui-monospace, Menlo, monospace" fontSize={28} fill={dark ? "#fafafa" : "#18181b"}>
                {s.name}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-center font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
        Stylized route, not to scale
      </p>
    </div>
  );
};
