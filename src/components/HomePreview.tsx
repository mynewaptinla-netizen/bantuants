import { ArrowRight } from "lucide-react";
import { CharacterSheet } from "../types/character";
import { HistoricTimeline } from "./HistoricTimeline";

type Loc = { id: string; name: string; district: string; caption: string };
type Pillar = { id: string; title: string };

type Props = {
  locations: Loc[];
  pillars: Pillar[];
  characters: CharacterSheet[];
  onOpenMembership?: () => void;
};

export const HomePreview: React.FC<Props> = ({ locations, pillars, characters, onOpenMembership }) => {
  const crew = characters.slice(0, 6);
  const places = locations.slice(0, 3);

  return (
    <>
      {/* THE WORLD */}
      <section id="home-preview-world" className="bg-zinc-950 px-6 py-28 text-white">
        <div className="mx-auto max-w-[1360px]">
        <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase">The World</p>
        <h2
          className="mt-4 max-w-3xl font-sans text-4xl font-semibold tracking-[-0.03em] text-white uppercase sm:text-6xl"
          style={{ textWrap: "balance" }}
        >
          A dual-world Africa, 2088.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
          {places.map((loc) => (
            <article key={loc.id} className="bg-zinc-950 p-8">
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">{loc.district}</p>
              <h3 className="mt-4 font-display text-2xl font-medium text-white">{loc.name}</h3>
              <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-white/60">{loc.caption}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {pillars.map((p) => (
            <span
              key={p.id}
              className="rounded-full border border-white/20 px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-white/75 uppercase"
            >
              {p.title}
            </span>
          ))}
        </div>
        </div>
      </section>

      {/* WISDOM OF THE ANT */}
      <section id="home-preview-wisdom" className="bg-zinc-950 px-6 py-28 text-white">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 md:grid-cols-[1.1fr_1fr]">
          <figure className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src="/characters/king-solomon-ant.jpg"
              alt="King Solomon Ant, a crowned ant ruler in a robe, holding a scroll"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </figure>
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase">The Ant’s Way</p>
            <blockquote className="mt-6 font-display text-3xl leading-snug italic text-white/90 sm:text-4xl">
              “Go to the ant, thou sluggard; consider her ways, and be wise: which having no guide, overseer, or ruler, provideth her meat in the summer, and gathereth her food in the harvest.”
            </blockquote>
            <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-amber-200/80 uppercase">Proverbs 6:6–8 (KJV) · traditionally attributed to King Solomon</p>
            <p className="mt-10 font-sans text-2xl font-semibold tracking-[-0.02em] uppercase sm:text-3xl">Be like ants.</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              Plan in the good season. Work together. Be ready before the harvest is gone.
            </p>
          </div>
        </div>
      </section>

      {/* HISTORIC FIGURES TIMELINE */}
      <section id="home-preview-history" className="bg-black px-6 py-28 text-white">
        <div className="mx-auto max-w-[1360px]">
          <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase">The Lineage</p>
          <h2 className="mt-4 max-w-3xl font-sans text-4xl font-semibold tracking-[-0.03em] uppercase sm:text-6xl">
            The memory is older than the story.
          </h2>
          <div className="mt-16">
            <HistoricTimeline />
          </div>
        </div>
      </section>

      {/* THE CREW */}
      <section id="home-preview-crew" className="bg-black px-6 py-28 text-white">
        <div className="mx-auto max-w-[1360px]">
          <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase">The Crew</p>
          <h2 className="mt-4 font-sans text-4xl font-semibold tracking-[-0.03em] uppercase sm:text-6xl">
            Memory has a cast.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {crew.map((c) => (
              <article key={c.id}>
                <p className="font-mono text-[11px] tracking-[0.2em] text-amber-200/80 uppercase">{c.role}</p>
                <h3 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.02em] uppercase">{c.name}</h3>
                <p className="mt-1 font-display text-lg italic text-white/60">{c.epithet}</p>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-white/60">{c.logline}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRAILER — COMING SOON */}
      <section className="bg-black px-6 py-28">
        <div className="relative isolate mx-auto flex max-w-[1360px] aspect-[2.39/1] min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black text-center text-white">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_20%,#7c2d12_0%,transparent_55%),radial-gradient(ellipse_at_80%_80%,#064e3b_0%,transparent_55%)] opacity-70" />
          <div className="bant-grain absolute inset-0 -z-10 opacity-[0.12] mix-blend-overlay" />
          <p className="font-mono text-[11px] tracking-[0.3em] text-white/60 uppercase">Official Trailer</p>
          <h2 className="mt-4 font-sans text-5xl font-semibold tracking-[-0.03em] uppercase sm:text-8xl">
            Coming Soon
          </h2>
          <p className="mx-auto mt-5 max-w-md px-6 text-sm text-white/60">
            The first look at the Dual Kingdom is in production.
          </p>
          {onOpenMembership && (
            <button
              type="button"
              onClick={onOpenMembership}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-black uppercase transition hover:bg-amber-100"
            >
              Get notified
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </section>
    </>
  );
};
