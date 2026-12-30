import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

type Layers = {
  surface?: string; // top: Prosperity Council sky and towers
  mines?: string; // middle: the Burrows
  kwalanjani?: string; // bottom: the lost city, revealed by the torch
  kamau?: string; // foreground: Kamau seen from behind, holding the torch
};

type Props = {
  subtitle?: string;
  heroImageUrl?: string | null;
  layers?: Layers;
  specs: { label: string; value: string }[];
  onGetNotified: () => void;
  onExploreClub: () => void;
  ownerSlot?: React.ReactNode;
};

// How far each layer travels (px) at the edge of the pointer range.
// Deeper layers move more, which is what sells the parallax.
const DEPTH = { surface: 6, mines: 14, kwalanjani: 22, kamau: 36 } as const;

// Radius of the torch's circle of light, in px.
const TORCH_RADIUS = 190;

const layerBox = "pointer-events-none absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]";

export const HeroCinema: React.FC<Props> = (p) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const setVars = (vars: Record<string, string>) => {
    const el = sectionRef.current;
    if (!el) return;
    for (const key of Object.keys(vars)) el.style.setProperty(key, vars[key]);
  };

  // Mouse hover or finger drag moves the torch and the parallax together.
  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setVars({
      "--px": String((x - 0.5) * 2),
      "--py": String((y - 0.5) * 2),
      "--tx": `${(x * 100).toFixed(2)}%`,
      "--ty": `${(y * 100).toFixed(2)}%`,
      "--tr": `${TORCH_RADIUS}px`,
      "--to": "1",
    });
  };

  // Torch goes out when the pointer leaves the hero.
  const handleLeave = () => setVars({ "--tr": "0px", "--to": "0" });

  const L = p.layers || {};
  const surfaceSrc = L.surface ?? p.heroImageUrl ?? null;

  const travel = (key: keyof typeof DEPTH) =>
    reduceMotion
      ? undefined
      : {
          transform: `translate3d(calc(var(--px, 0) * ${DEPTH[key]}px), calc(var(--py, 0) * ${DEPTH[key]}px), 0)`,
        };

  // Kwalanjani is only visible inside the torch's circle of light.
  const kwalMask = reduceMotion
    ? undefined
    : {
        maskImage: `radial-gradient(circle var(--tr, 0px) at var(--tx, 50%) var(--ty, 50%), #000 0%, #000 55%, transparent 100%)`,
        WebkitMaskImage: `radial-gradient(circle var(--tr, 0px) at var(--tx, 50%) var(--ty, 50%), #000 0%, #000 55%, transparent 100%)`,
      };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handleMove}
      onPointerDown={handleMove}
      onPointerLeave={handleLeave}
      className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden bg-black text-white"
      style={{ touchAction: "pan-y" }}
    >
      {/* Backdrop: three parallax layers, the torch reveal and Kamau in front */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Surface (top) */}
        <div className={layerBox} style={travel("surface")}>
          {surfaceSrc ? (
            <img src={surfaceSrc} alt="" className="h-full w-full object-cover object-center opacity-60" />
          ) : (
            <div className="h-full w-full bg-[linear-gradient(180deg,#d6b76a_0%,#7c5a22_42%,#1c1408_100%)] opacity-60" />
          )}
        </div>

        {/* Mines (middle) */}
        <div className={layerBox} style={travel("mines")}>
          {L.mines ? (
            <img src={L.mines} alt="" className="h-full w-full object-cover object-center" />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_30%_60%,rgba(16,185,129,0.22),transparent_55%),linear-gradient(180deg,#2a1a0c,#0b0704)]" />
          )}
        </div>

        {/* Torchlight warms the mines where it falls */}
        <div
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{
            opacity: "var(--to, 0)",
            background:
              "radial-gradient(circle var(--tr, 0px) at var(--tx, 50%) var(--ty, 50%), rgba(253,230,138,0.22), transparent 100%)",
          }}
        />

        {/* Kwalanjani (bottom): hidden until the torch reveals it */}
        <div className={layerBox} style={{ ...travel("kwalanjani"), ...kwalMask }}>
          {L.kwalanjani ? (
            <img src={L.kwalanjani} alt="" className="h-full w-full object-cover object-center" />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(circle_at_50%_40%,#10b981_0%,transparent_55%),linear-gradient(180deg,#022c22,#000)]" />
          )}
        </div>
        {reduceMotion && (
          <div className="pointer-events-none absolute inset-0 bg-emerald-900/30" />
        )}

        {/* Kamau (foreground) */}
        <div className={layerBox} style={travel("kamau")}>
          {L.kamau ? (
            <img src={L.kamau} alt="" className="h-full w-full object-cover object-bottom" />
          ) : (
            <div className="absolute bottom-0 left-[6%] h-[70%] w-[16%] rounded-t-[50%] bg-gradient-to-t from-black via-black/90 to-black/10" />
          )}
        </div>

        {/* Torch flame (follows the reveal) */}
        {!reduceMotion && (
          <div
            className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100"
            style={{
              left: "var(--tx, 50%)",
              top: "var(--ty, 50%)",
              opacity: "var(--to, 0)",
              boxShadow: "0 0 36px 16px rgba(253,230,138,0.45), 0 0 90px 40px rgba(16,185,129,0.25)",
            }}
          />
        )}

        {/* Legibility scrim: keeps the text readable without hiding the layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/90" />
        <div className="bant-grain absolute inset-0 opacity-[0.1] mix-blend-overlay" />
      </div>

      {/* Top meta line */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pt-8 text-xs tracking-[0.18em] text-white/60 sm:pt-10">
        <span>Bantu Ants Travel Club</span>
        <span>{p.subtitle || "Season 1 · In Production"}</span>
      </div>

      {/* Center stage: single clear value proposition and dominant CTA */}
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
        <h1
          className="bant-rise font-sans text-[clamp(2.6rem,7vw,5.75rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-white"
          style={{ textWrap: "balance" }}
        >
          The Kwanzite Chronicles
        </h1>

        <p
          className="bant-fade mt-5 font-display text-xl font-normal text-amber-200/95 sm:text-2xl"
          style={{ textWrap: "balance" }}
        >
          An Afrofuturist Animated Series &amp; Cultural Travel Club
        </p>

        <div className="bant-rule mx-auto my-7 h-px w-28 bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        <p className="bant-fade max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-base sm:leading-7">
          In 2088, inside a divided African empire where ancestral memory is
          mined as fuel, a quiet miner and his crew of outcasts pull off daring
          heists to reclaim stolen history—and unlock the lost city of
          Kwalanjani.
        </p>

        <p className="bant-fade mt-4 max-w-xl text-sm italic text-white/55">
          Like ants, we build underground, move as one, and carry our history
          forward.
        </p>

        <div className="bant-fade mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={p.onGetNotified}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-black uppercase transition hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
          >
            Watch Teaser / Get Notified
          </button>
          <button
            type="button"
            onClick={p.onExploreClub}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 px-4 py-3.5 text-xs font-medium tracking-[0.12em] text-white/75 uppercase transition hover:text-white"
          >
            Explore the Club
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          {p.ownerSlot}
        </div>
      </div>

      {/* Bottom concise spec bar */}
      <div className="border-t border-white/10 bg-black/50 backdrop-blur-xs">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-4 px-6 py-5 text-center sm:grid-cols-3 sm:text-left">
          {p.specs.map((s) => (
            <div key={s.label}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                {s.label}
              </p>
              <p className="mt-0.5 text-xs text-white/85">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
