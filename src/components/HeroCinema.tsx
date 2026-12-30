import React, { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

type Props = {
  subtitle?: string;
  heroImageUrl?: string | null;
  specs: { label: string; value: string }[];
  onGetNotified: () => void;
  onExploreClub: () => void;
  ownerSlot?: React.ReactNode;
};

const SURFACE_SRC = "/assets/hero/surface.png";
const MINES_SRC = "/assets/hero/mines.png";
const KWALANJANI_SRC = "/assets/hero/kwalanjani.png?v=artifacts";
const KAMAU_SRC = "/assets/hero/kamau.png";

// Resting Kwanzite torch coordinates (% of stage) aligned near Kamau's outstretched torch
const DEFAULT_TORCH_X = 36;
const DEFAULT_TORCH_Y = 56;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export const HeroCinema: React.FC<Props> = (p) => {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const surfaceRef = useRef<HTMLDivElement>(null);
  const minesBackRef = useRef<HTMLDivElement>(null);
  const minesFrontRef = useRef<HTMLDivElement>(null);
  const minesHazeRef = useRef<HTMLDivElement>(null);
  const kwalRef = useRef<HTMLDivElement>(null);
  const kwalRevealRef = useRef<HTMLDivElement>(null);
  const kwalAmbientRef = useRef<HTMLDivElement>(null);
  const torchGlowRef = useRef<HTMLDivElement>(null);
  const kamauRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const kwalHeaderRef = useRef<HTMLDivElement>(null);

  const [hasMovedTorch, setHasMovedTorch] = useState(false);
  const [depthPhase, setDepthPhase] = useState<0 | 1 | 2>(0);
  const phaseRef = useRef<0 | 1 | 2>(0);

  const targetRef = useRef({
    px: 0,
    py: 0,
    scroll: 0,
    tx: DEFAULT_TORCH_X,
    ty: DEFAULT_TORCH_Y,
    radius: 220,
    active: false,
  });

  const currentRef = useRef({
    px: 0,
    py: 0,
    scroll: 0,
    tx: DEFAULT_TORCH_X,
    ty: DEFAULT_TORCH_Y,
    radius: 220,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    const applyFrame = () => {
      const target = targetRef.current;
      const cur = currentRef.current;
      const ease = prefersReduced ? 1 : 0.11;

      cur.px += (target.px - cur.px) * ease;
      cur.py += (target.py - cur.py) * ease;
      cur.scroll += (target.scroll - cur.scroll) * (prefersReduced ? 1 : 0.1);
      cur.tx += (target.tx - cur.tx) * (prefersReduced ? 1 : 0.16);
      cur.ty += (target.ty - cur.ty) * (prefersReduced ? 1 : 0.16);
      cur.radius += (target.radius - cur.radius) * 0.1;

      const s = prefersReduced ? 0 : cur.scroll;
      const pMul = prefersReduced ? 0 : 1;

      // Update discrete chapter label only on threshold crossing
      const nextPhase: 0 | 1 | 2 = s < 0.24 ? 0 : s < 0.62 ? 1 : 2;
      if (nextPhase !== phaseRef.current) {
        phaseRef.current = nextPhase;
        setDepthPhase(nextPhase);
      }

      // ---- 1. SURFACE (top, drifts slowest & recedes upward as you descend underground) ----
      const surfaceFade = 1 - smoothstep(0.14, 0.48, s);
      if (surfaceRef.current) {
        const x = cur.px * -10 * pMul;
        const y = (cur.py * -6 - s * 135) * pMul;
        surfaceRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${(1.06 + s * 0.08).toFixed(3)})`;
        surfaceRef.current.style.opacity = surfaceFade.toFixed(3);
      }

      // ---- 2. MINES BACK PLANE (deeper cavernous shaft wall, creates real depth as you drop) ----
      const minesEnter = smoothstep(0.05, 0.34, s);
      const minesExit = 1 - smoothstep(0.64, 0.9, s);
      const minesAlpha = (0.36 + 0.54 * minesEnter) * minesExit;
      if (minesBackRef.current) {
        const x = cur.px * -16 * pMul;
        const y = (cur.py * -10 + (0.28 - s) * 165) * pMul;
        const scale = 1.12 + s * 0.24;
        minesBackRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        minesBackRef.current.style.opacity = (minesAlpha * 0.58).toFixed(3);
      }

      // ---- 3. MINES FRONT PLANE (stacked shipping-container spires & emerald Kwanzite veins zooming past) ----
      if (minesFrontRef.current) {
        const x = cur.px * -30 * pMul;
        const y = (cur.py * -18 + (0.38 - s) * 240) * pMul;
        const scale = 1.04 + s * 0.44;
        minesFrontRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        minesFrontRef.current.style.opacity = (0.68 + 0.32 * minesEnter) * minesExit >= 0
          ? ((0.68 + 0.32 * minesEnter) * minesExit).toFixed(3)
          : "0";
      }

      // Subtle emerald mine-shaft mist rising during the deep middle descent
      if (minesHazeRef.current) {
        const midPeak = smoothstep(0.18, 0.48, s) * (1 - smoothstep(0.56, 0.88, s));
        minesHazeRef.current.style.opacity = (midPeak * 0.85).toFixed(3);
      }

      // ---- 4. KWALANJANI (hidden beneath the Mines until you descend, then revealed ONLY inside the green torch) ----
      const kwalUnlock = prefersReduced ? 1 : smoothstep(0.46, 0.8, s);
      if (kwalRef.current) {
        const x = cur.px * -34 * pMul;
        const y = (cur.py * -20 + (1 - s) * 72) * pMul;
        const scale = 1.12 - s * 0.04;
        kwalRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      }

      if (kwalAmbientRef.current) {
        // Whisper-faint stone silhouette in total shadow once deep underground
        kwalAmbientRef.current.style.opacity = (0.02 + kwalUnlock * 0.06).toFixed(3);
      }

      // Local mask coordinates mapped to kwalRef bounds (top 14%, height 86%, inset-x -4%..104%)
      const r = cur.radius * (0.72 + 0.38 * kwalUnlock);
      const kx = ((cur.tx + 4) / 108) * 100;
      const ky = ((cur.ty - 14) / 86) * 100;
      const maskVal = `radial-gradient(circle ${r.toFixed(0)}px at ${kx.toFixed(2)}% ${ky.toFixed(2)}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 38%, rgba(0,0,0,0.44) 68%, rgba(0,0,0,0) 100%)`;

      if (kwalRevealRef.current) {
        kwalRevealRef.current.style.maskImage = maskVal;
        kwalRevealRef.current.style.webkitMaskImage = maskVal;
        // Hidden while high in the Surface & deep in the Mines; blooms into full reach as you arrive at Kwalanjani
        kwalRevealRef.current.style.opacity = (0.1 + 0.9 * kwalUnlock).toFixed(3);
      }

      // ---- 5. KWANZITE GREEN TORCH GLOW (tracks pointer/touch) ----
      if (torchGlowRef.current) {
        const glowR = cur.radius * 1.18;
        const glowStrength = 0.24 + 0.14 * kwalUnlock;
        torchGlowRef.current.style.background = `radial-gradient(circle ${glowR.toFixed(0)}px at ${cur.tx.toFixed(2)}% ${cur.ty.toFixed(2)}%, rgba(56,227,159,${glowStrength.toFixed(2)}) 0%, rgba(16,185,129,0.16) 40%, rgba(4,120,87,0.06) 62%, rgba(0,0,0,0) 80%)`;
      }

      // ---- 6. KAMAU (foreground, fastest parallax, rises slightly closer into frame during descent) ----
      if (kamauRef.current) {
        const x = cur.px * -52 * pMul;
        const y = (cur.py * -18 + s * 18) * pMul;
        const scale = 1.05 + s * 0.08;
        kamauRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      }

      // ---- 7. HERO TITLE COPY (immediately legible at scroll=0, gently parts during the deep descent) ----
      if (copyRef.current) {
        const copyFade = 1 - smoothstep(0.1, 0.36, s);
        const copyY = -s * 76 * pMul;
        copyRef.current.style.opacity = copyFade.toFixed(3);
        copyRef.current.style.transform = `translate3d(0, ${copyY.toFixed(2)}px, 0)`;
        copyRef.current.style.pointerEvents = copyFade < 0.1 ? "none" : "auto";
      }

      // ---- 8. KWALANJANI RECLAIMING-OUR-STORIES HEADER (fades in smoothly as you arrive in the sanctuary) ----
      if (kwalHeaderRef.current) {
        const headerIn = smoothstep(0.56, 0.82, s);
        const headerY = (1 - headerIn) * 28 * pMul;
        kwalHeaderRef.current.style.opacity = headerIn.toFixed(3);
        kwalHeaderRef.current.style.transform = `translate3d(0, ${headerY.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(applyFrame);
    };

    const handleScroll = () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const rect = track.getBoundingClientRect();
      const stickyOffset = 80; // matches sticky header height (5rem)
      const scrollable = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const raw = clamp01((stickyOffset - rect.top) / scrollable);
      targetRef.current.scroll = Number.isFinite(raw) ? raw : 0;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const baseRadius = w < 640 ? 155 : w < 1024 ? 215 : 275;
      targetRef.current.radius = targetRef.current.active ? baseRadius * 1.08 : baseRadius * 0.94;
      handleScroll();
    };

    handleResize();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    rafId = window.requestAnimationFrame(applyFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const updatePointerFromClient = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = clamp01((clientX - rect.left) / rect.width);
    const ny = clamp01((clientY - rect.top) / rect.height);
    const w = window.innerWidth;
    const activeRadius = w < 640 ? 178 : w < 1024 ? 245 : 305;

    targetRef.current.px = nx * 2 - 1;
    targetRef.current.py = ny * 2 - 1;
    targetRef.current.tx = nx * 100;
    targetRef.current.ty = ny * 100;
    targetRef.current.radius = activeRadius;
    targetRef.current.active = true;

    if (!hasMovedTorch) setHasMovedTorch(true);
  };

  const handlePointerLeave = () => {
    const w = window.innerWidth;
    targetRef.current.px = 0;
    targetRef.current.py = 0;
    targetRef.current.tx = DEFAULT_TORCH_X;
    targetRef.current.ty = DEFAULT_TORCH_Y;
    targetRef.current.radius = w < 640 ? 150 : w < 1024 ? 200 : 250;
    targetRef.current.active = false;
  };

  const depthLabels = [
    { name: "01 · The Surface", sub: "Prosperity Council skyline above the mines" },
    { name: "02 · The Burrows", sub: "Descending past the Kwanzite container spires" },
    { name: "03 · Kwalanjani", sub: "Sweep the Kwanzite torch to reveal the sanctuary" },
  ];

  const activeDepth = depthLabels[depthPhase];

  return (
    <section
      ref={trackRef}
      className="relative h-[220svh] bg-[#040607] text-white motion-reduce:h-auto sm:h-[240svh]"
    >
      {/* Sticky full-viewport cinematic stage */}
      <div
        ref={stageRef}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") {
            updatePointerFromClient(e.clientX, e.clientY);
          }
        }}
        onPointerDown={(e) => {
          updatePointerFromClient(e.clientX, e.clientY);
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (touch) {
            updatePointerFromClient(touch.clientX, touch.clientY);
          }
        }}
        onPointerLeave={handlePointerLeave}
        style={{ touchAction: "pan-y" }}
        className="sticky top-20 isolate flex h-[calc(100svh-5rem)] min-h-[540px] flex-col justify-between overflow-hidden bg-[#040607] select-none"
      >
        {/* ============================================================
            FOUR-LAYER PARALLAX STAGE (Surface -> Multi-Depth Mines -> Kwalanjani -> Kamau)
        ============================================================ */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#040607]">
          {/* Deep obsidian shaft backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(120,86,42,0.22)_0%,transparent_48%),linear-gradient(180deg,#120e09_0%,#050908_50%,#020405_100%)]" />

          {/* KWALANJANI (Bottom Emerald Sanctuary — dark & hidden until descent + Kwanzite torch) */}
          <div
            ref={kwalRef}
            className="absolute inset-x-[-4%] bottom-0 h-[86%] will-change-transform"
            style={{ transform: "translate3d(0,72px,0) scale(1.12)" }}
          >
            {/* Barely perceptible silhouette in darkness */}
            <div ref={kwalAmbientRef} className="absolute inset-0 opacity-[0.02]">
              <img
                src={KWALANJANI_SRC}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center brightness-50"
              />
            </div>

            {/* Kwanzite-torch revealed emerald sanctuary */}
            <div
              ref={kwalRevealRef}
              className="absolute inset-0 opacity-10 will-change-[mask-image,opacity]"
              style={{
                maskImage: `radial-gradient(circle 200px at ${(((DEFAULT_TORCH_X + 4) / 108) * 100).toFixed(2)}% ${(((DEFAULT_TORCH_Y - 14) / 86) * 100).toFixed(2)}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.44) 68%, rgba(0,0,0,0) 100%)`,
                WebkitMaskImage: `radial-gradient(circle 200px at ${(((DEFAULT_TORCH_X + 4) / 108) * 100).toFixed(2)}% ${(((DEFAULT_TORCH_Y - 14) / 86) * 100).toFixed(2)}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.44) 68%, rgba(0,0,0,0) 100%)`,
              }}
            >
              <img
                src={KWALANJANI_SRC}
                alt="Kwalanjani emerald sanctuary with carved monoliths and star-map ceiling"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center brightness-110 contrast-110 saturate-115"
              />
            </div>
          </div>

          {/* MINES BACK PLANE (deeper parallax cavern walls for vertical shaft depth) */}
          <div
            ref={minesBackRef}
            className="absolute inset-x-[-6%] top-[10%] h-[78%] opacity-20 will-change-transform"
            style={{ transform: "translate3d(0,46px,0) scale(1.12)" }}
          >
            <img
              src={MINES_SRC}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-x-[-1] object-cover object-center brightness-55 blur-[1.5px]"
            />
          </div>

          {/* MINES FRONT PLANE (towering stacked shipping-container spires & emerald Kwanzite veins) */}
          <div
            ref={minesFrontRef}
            className="absolute inset-x-[-5%] top-[16%] h-[70%] opacity-70 will-change-transform"
            style={{ transform: "translate3d(0,90px,0) scale(1.04)" }}
          >
            <img
              src={MINES_SRC}
              alt="The Burrows stacked shipping-container spires with glowing emerald Kwanzite veins"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center brightness-95"
            />
          </div>

          {/* Rising emerald shaft mist during the Mines descent */}
          <div
            ref={minesHazeRef}
            className="absolute inset-0 opacity-0 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(ellipse at 50% 62%, rgba(56,227,159,0.16) 0%, rgba(6,78,59,0.2) 38%, rgba(4,6,7,0.45) 78%)",
            }}
          />

          {/* SURFACE (Top champagne-gold sky, Prosperity Council towers, drones, Table Mountain) */}
          <div
            ref={surfaceRef}
            className="absolute inset-x-[-4%] top-[-2%] h-[54%] will-change-transform sm:h-[58%]"
            style={{ transform: "translate3d(0,0,0) scale(1.06)" }}
          >
            <img
              src={SURFACE_SRC}
              alt="The Surface skyline with Prosperity Council towers, drones, and Table Mountain"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top opacity-95"
            />
          </div>

          {/* Atmospheric vertical grading */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,6,7,0.44)_0%,rgba(4,6,7,0.1)_22%,rgba(4,6,7,0.34)_58%,rgba(4,6,7,0.62)_100%)]" />

          {/* Dynamic Kwanzite green torchlight aura following pointer / touch */}
          <div
            ref={torchGlowRef}
            className="absolute inset-0 mix-blend-screen"
            style={{
              background: `radial-gradient(circle 260px at ${DEFAULT_TORCH_X}% ${DEFAULT_TORCH_Y}%, rgba(56,227,159,0.24) 0%, rgba(16,185,129,0.16) 40%, rgba(4,120,87,0.06) 62%, rgba(0,0,0,0) 80%)`,
            }}
          />

          {/* KAMAU (Foreground, seen from behind holding blazing Kwanzite green torch) */}
          <div
            ref={kamauRef}
            className="absolute bottom-[-2%] left-[-4%] w-[92%] max-w-[1160px] will-change-transform sm:left-[-2%] sm:w-[78%] lg:w-[70%]"
            style={{ transform: "translate3d(0,0,0) scale(1.05)" }}
          >
            <div className="relative aspect-[1376/576] w-full">
              {/* Soft Kwanzite emerald flame glow pulsing behind Kamau's torch */}
              <div className="hero-torch-flicker absolute top-[4%] left-[25%] h-[34%] w-[22%] rounded-full bg-[radial-gradient(circle,rgba(110,231,183,0.48)_0%,rgba(56,227,159,0.24)_38%,rgba(16,185,129,0.08)_60%,transparent_76%)] blur-xl" />
              <img
                src={KAMAU_SRC}
                alt="Kamau seen from behind at the edge of the shaft holding a glowing Kwanzite green torch"
                referrerPolicy="no-referrer"
                className="relative h-full w-full object-contain object-left-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.88)]"
              />
            </div>
          </div>

          {/* Readability scrim behind right-side hero copy */}
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_42%,rgba(4,6,7,0.62)_0%,rgba(4,6,7,0.26)_46%,transparent_74%)] sm:bg-[linear-gradient(90deg,rgba(4,6,7,0.06)_0%,rgba(4,6,7,0.44)_44%,rgba(4,6,7,0.68)_100%)]"
            style={{ opacity: depthPhase === 0 ? 1 : depthPhase === 1 ? 0.35 : 0.2 }}
          />
          <div className="bant-grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
        </div>

        {/* Top bar line inside hero stage */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pt-6 text-xs tracking-[0.18em] text-white/75 sm:pt-8">
          <span>Bantu Ants Travel Club</span>
          <span className="transition-opacity duration-300">{activeDepth.name}</span>
        </div>

        {/* Hero Editorial Stage — visible immediately at scroll=0, fades smoothly as you descend */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 items-center px-6 py-10 sm:py-12 lg:justify-end">
          <div
            ref={copyRef}
            className="flex w-full max-w-xl flex-col items-center text-center will-change-[transform,opacity] lg:mr-6 lg:items-start lg:text-left"
          >
            <h1
              className="bant-rise font-sans text-[clamp(2.4rem,5.6vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]"
              style={{ textWrap: "balance" }}
            >
              The Kwanzite Chronicles
            </h1>

            <p
              className="bant-fade mt-4 font-display text-xl font-normal text-emerald-200/95 drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)] sm:text-2xl"
              style={{ textWrap: "balance" }}
            >
              An Afrofuturist Animated Series &amp; Cultural Travel Club
            </p>

            <div className="bant-rule my-6 h-px w-24 bg-gradient-to-r from-emerald-300/80 via-white/50 to-transparent" />

            <p className="bant-fade max-w-lg text-[15px] leading-relaxed text-white/88 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-base sm:leading-7">
              In 2088, inside a divided African empire where ancestral memory is
              mined as fuel, a quiet miner and his crew of outcasts pull off
              daring heists to reclaim stolen history—and unlock the lost city of
              Kwalanjani.
            </p>

            <p className="bant-fade mt-3.5 max-w-md text-sm italic text-white/65 drop-shadow-[0_2px_10px_rgba(0,0,0,0.82)]">
              Like ants, we build underground, move as one, and carry our history
              forward.
            </p>

            <div className="bant-fade mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <button
                type="button"
                onClick={p.onGetNotified}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-black uppercase shadow-lg shadow-black/45 transition hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
              >
                Watch Teaser / Get Notified
              </button>
              <button
                type="button"
                onClick={p.onExploreClub}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 px-4 py-3.5 text-xs font-medium tracking-[0.12em] text-white/85 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] transition hover:text-white"
              >
                Explore the Club
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              {p.ownerSlot}
            </div>
          </div>
        </div>

        {/* Kwalanjani Reveal Header — emerges when descending into the hidden sanctuary */}
        <div
          ref={kwalHeaderRef}
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 opacity-0 will-change-[transform,opacity] sm:top-[16%]"
        >
          <div className="mx-auto flex w-full max-w-[1360px] justify-center px-6 lg:justify-end">
            <div className="max-w-lg text-center lg:mr-6 lg:max-w-md lg:text-right">
              <p className="font-mono text-[11px] tracking-[0.2em] text-emerald-300/90 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                The Vault of Kwalanjani
              </p>
              <h2
                className="mt-2 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.04] font-medium tracking-tight text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.9)]"
                style={{ textWrap: "balance" }}
              >
                Reclaiming Our Stories.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/82 drop-shadow-[0_2px_14px_rgba(0,0,0,0.92)] sm:text-[15px]">
                Benin Bronzes, the Golden Stool, the Ark of the Covenant—buried in
                darkness until we carry our light back to them.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom depth caption + concise spec bar */}
        <div className="relative z-10 border-t border-white/12 bg-black/62 backdrop-blur-xs">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid flex-1 grid-cols-1 gap-3 text-center sm:grid-cols-3 sm:text-left">
              {p.specs.map((s) => (
                <div key={s.label}>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                    {s.label}
                  </p>
                  <p className="mt-0.5 text-xs text-white/88">{s.value}</p>
                </div>
              ))}
            </div>
            <p
              className={`text-center font-mono text-[11px] tracking-[0.1em] text-emerald-200/80 transition-opacity duration-500 sm:text-right ${
                depthPhase === 2 && hasMovedTorch ? "opacity-55" : "opacity-95"
              }`}
            >
              {depthPhase === 0
                ? "Scroll to descend into the mines"
                : depthPhase === 1
                  ? activeDepth.sub
                  : activeDepth.sub}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
