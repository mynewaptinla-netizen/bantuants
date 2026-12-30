import { ArrowDown } from "lucide-react";

type Props = {
  subtitle?: string;
  heroImageUrl?: string | null;
  specs: { label: string; value: string }[];
  onGetNotified: () => void;
  onExploreClub: () => void;
  ownerSlot?: React.ReactNode;
};

export const HeroCinema: React.FC<Props> = (p) => {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden bg-black text-white">
      {/* Backdrop: key art (slow push-in) or cinematic atmospheric fallback */}
      <div className="absolute inset-0 -z-10">
        {p.heroImageUrl ? (
          <img
            src={p.heroImageUrl}
            alt=""
            className="bant-push h-full w-full object-cover object-center opacity-55"
          />
        ) : (
          <div className="bant-push h-full w-full bg-[radial-gradient(ellipse_at_28%_22%,#7c2d12_0%,transparent_54%),radial-gradient(ellipse_at_78%_78%,#064e3b_0%,transparent_56%),linear-gradient(180deg,#09090b,#000)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black" />
        <div className="bant-grain absolute inset-0 opacity-[0.1] mix-blend-overlay" />
      </div>

      {/* Top meta line */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pt-8 text-xs tracking-[0.18em] text-white/60 sm:pt-10">
        <span>Bantu Ants Travel Club</span>
        <span>{p.subtitle || "Season 1 · In Production"}</span>
      </div>

      {/* Center stage — single clear value proposition & dominant CTA */}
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
