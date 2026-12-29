import { ArrowDown } from "lucide-react";

type Props = {
  title: string;
  subtitle?: string;
  tagline: string;
  logline: string;
  billingLine: string;
  heroImageUrl?: string | null;
  specs: { label: string; value: string }[];
  onBegin: () => void;
  onExploreCast: () => void;
  ownerSlot?: React.ReactNode;
};

const CHAPTERS = [
  "Chapter 1 · The Story",
  "Chapter 2 · The Characters",
  "Chapter 3 · The Journey",
  "Chapter 4 · Wear the Journey",
  "Chapter 5 · Join the Crew",
];

export const HeroCinema: React.FC<Props> = (p) => {
  return (
    <section className="relative isolate h-[calc(100svh-4rem)] min-h-[560px] overflow-hidden bg-black text-white">
      {/* Backdrop: key art (slow push-in) or cinematic fallback */}
      <div className="absolute inset-0 -z-10">
        {p.heroImageUrl ? (
          <img
            src={p.heroImageUrl}
            alt=""
            className="bant-push h-full w-full object-cover object-center opacity-60"
          />
        ) : (
          <div className="bant-push h-full w-full bg-[radial-gradient(ellipse_at_30%_20%,#7c2d12_0%,transparent_55%),radial-gradient(ellipse_at_80%_80%,#064e3b_0%,transparent_55%),linear-gradient(180deg,#0a0a0a,#000)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black" />
        <div className="bant-grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
      </div>

      {/* Letterbox bars */}
      <div className="bant-bar absolute inset-x-0 top-0 h-[7vh] bg-black" />
      <div className="bant-bar absolute inset-x-0 bottom-0 h-[9vh] bg-black" />

      {/* Top meta line */}
      <div className="absolute inset-x-0 top-[9vh] flex items-center justify-between px-6 font-mono text-[11px] tracking-[0.28em] text-white/70 uppercase sm:px-10">
        {p.billingLine ? (
          <span className="hidden sm:inline">{p.billingLine}</span>
        ) : (
          <span aria-hidden="true" />
        )}
        <span>{p.subtitle}</span>
      </div>

      {/* Center stage */}
      <div className="flex h-full flex-col items-center justify-center px-6 pt-[10vh] pb-[14vh] text-center">
        <h1
          className="bant-rise mt-2 font-sans text-[clamp(3.2rem,11vw,10rem)] leading-[0.86] font-semibold tracking-[-0.035em] uppercase"
          style={{ textWrap: "balance" }}
        >
          {p.title}
        </h1>

        <div className="bant-rule mx-auto mt-8 h-px w-40 bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        <p className="bant-fade mt-7 font-display text-xl italic text-white/90 sm:text-2xl">
          “{p.tagline}”
        </p>
        <p className="bant-fade mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
          {p.logline}
        </p>

        <div className="bant-fade mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={p.onBegin}
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-black uppercase transition hover:bg-amber-100"
          >
            Explore the World
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/40 px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-amber-100 uppercase">
            Trailer · Coming Soon
          </span>
          <button
            type="button"
            onClick={p.onExploreCast}
            className="text-[11px] font-medium tracking-[0.2em] text-white/60 uppercase underline-offset-8 hover:text-white hover:underline"
          >
            Meet the Crew
          </button>
          {p.ownerSlot}
        </div>
      </div>

      {/* Spec strip, sits in the bottom letterbox */}
      <div className="absolute inset-x-0 bottom-[9vh] hidden grid-cols-4 gap-6 px-10 lg:grid">
        {p.specs.map((s) => (
          <div key={s.label}>
            <p className="font-mono text-[10px] tracking-[0.24em] text-white/45 uppercase">{s.label}</p>
            <p className="mt-1 text-xs text-white/85">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Chapter ticker in the bottom bar */}
      <div className="absolute inset-x-0 bottom-0 flex h-[9vh] items-center overflow-hidden">
        <div className="bant-marquee flex w-max gap-12 whitespace-nowrap font-mono text-[11px] tracking-[0.3em] text-white/70 uppercase">
          {[...CHAPTERS, ...CHAPTERS].map((c, i) => (
            <span key={i}>
              {c} <span className="text-amber-200/70">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
