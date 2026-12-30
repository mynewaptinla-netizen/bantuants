import { ArrowRight, Compass } from "lucide-react";
import { CharacterSheet } from "../types/character";
import { StoryworldBible } from "../types/storyworld";
import { HistoricTimeline } from "./HistoricTimeline";

interface WorldLoreViewProps {
  storyworld: StoryworldBible;
  characters: CharacterSheet[];
  onOpenTravel: () => void;
  onOpenMembership: () => void;
}

export const WorldLoreView: React.FC<WorldLoreViewProps> = ({
  storyworld,
  characters,
  onOpenTravel,
  onOpenMembership,
}) => {
  const principalCrew = characters.slice(0, 9);
  const extendedCast = characters.slice(9);
  const factions = storyworld.factions || [];
  const iconicSpirits = storyworld.iconicSpirits || [];

  return (
    <div className="bg-black text-white">
      {/* Intro Header */}
      <section className="border-b border-white/10 bg-zinc-950 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px]">
          <p className="font-mono text-[11px] tracking-[0.22em] text-amber-200/80 uppercase">
            The World · Story Archive
          </p>
          <h1
            className="mt-4 max-w-3xl font-sans text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl"
            style={{ textWrap: "balance" }}
          >
            Inside the Dual Kingdom of 2088.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70">
            The deeper mythology, power structures, historical lineage, and full
            character dossiers behind{" "}
            <span className="text-white">{storyworld.subtitle}</span>.
          </p>
        </div>
      </section>

      {/* World Atlas — All 4 Locations */}
      <section className="border-b border-white/10 bg-black px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px]">
          <p className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
            Atlas of 2088
          </p>
          <h2
            className="mt-3 max-w-2xl font-sans text-3xl font-semibold tracking-[-0.02em] text-white sm:text-5xl"
            style={{ textWrap: "balance" }}
          >
            Stacked worlds and buried archives.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {storyworld.locations.map((loc) => (
              <article
                key={loc.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-zinc-950 p-7 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-amber-200/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Compass className="h-3.5 w-3.5" />
                      {loc.elevation}
                    </span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span className="text-white/50">{loc.coordinates}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-white sm:text-3xl">
                    {loc.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/50">{loc.district}</p>
                  <p className="mt-5 text-sm leading-relaxed text-white/70">
                    {loc.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs text-white/50">
                  Atmosphere: {loc.atmosphericNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The 4 Lore Pillars (moved off homepage) */}
      <section className="border-b border-white/10 bg-zinc-950 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px]">
          <p className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
            Rules of the Universe
          </p>
          <h2
            className="mt-3 max-w-2xl font-sans text-3xl font-semibold tracking-[-0.02em] text-white sm:text-5xl"
            style={{ textWrap: "balance" }}
          >
            Four pillars of the Dual Kingdom.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 md:grid-cols-2 lg:grid-cols-4">
            {storyworld.pillars.map((pillar) => (
              <article key={pillar.id} className="flex flex-col gap-3">
                <span className="font-mono text-xs text-amber-200/80 tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="font-display text-xl font-medium text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/65">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>

          {factions.length > 0 && (
            <div className="mt-16 border-t border-white/10 pt-12">
              <p className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
                Factions &amp; Power Structure
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {factions.map((fac) => (
                  <article
                    key={fac.id}
                    className="rounded-xl border border-white/10 bg-black p-6"
                  >
                    <p className="font-mono text-[11px] text-amber-200/80">
                      {fac.realm} · {fac.stance}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-medium text-white">
                      {fac.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">
                      {fac.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Historical Lineage Timeline (moved off homepage) */}
      <section
        id="world-lineage"
        className="border-b border-white/10 bg-black px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1360px]">
          <p className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
            The Lineage
          </p>
          <h2
            className="mt-3 max-w-3xl font-sans text-3xl font-semibold tracking-[-0.02em] text-white sm:text-5xl"
            style={{ textWrap: "balance" }}
          >
            The memory is older than the story.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">
            The real African sovereigns, thinkers, and freedom builders who echo
            through the vaults of Kwalanjani and inspire our real-world Travel
            Club routes.
          </p>
          <div className="mt-14">
            <HistoricTimeline />
          </div>
        </div>
      </section>

      {/* Full Cast Dossiers */}
      <section className="border-b border-white/10 bg-zinc-950 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px]">
          <p className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
            Character Archive
          </p>
          <h2
            className="mt-3 max-w-2xl font-sans text-3xl font-semibold tracking-[-0.02em] text-white sm:text-5xl"
            style={{ textWrap: "balance" }}
          >
            Full crew dossiers.
          </h2>

          {(() => {
            const withPortraits = principalCrew.filter(
              (c) => Boolean(c.finalImageUrl || c.draftImageUrl)
            );
            const withoutPortraits = principalCrew.filter(
              (c) => !(c.finalImageUrl || c.draftImageUrl)
            );

            return (
              <div className="mt-12 space-y-10">
                {withPortraits.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-8 ${
                      withPortraits.length === 2 || withPortraits.length === 4
                        ? "xl:grid-cols-2"
                        : "md:grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {withPortraits.map((c) => {
                      const portraitUrl = (c.finalImageUrl || c.draftImageUrl)!;
                      const displayName =
                        c.id === "char-08" ? "Bishop Makorokoro" : c.name;
                      const isWideFeature =
                        withPortraits.length === 7 && c.id === "char-09";
                      const isSplit =
                        withPortraits.length <= 2 ||
                        withPortraits.length === 4 ||
                        isWideFeature;
                      return (
                        <article
                          key={c.id}
                          className={`grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-black ${
                            isWideFeature
                              ? "md:col-span-2 lg:col-span-3 sm:grid-cols-[minmax(300px,42%)_1fr]"
                              : isSplit
                              ? "sm:grid-cols-[minmax(280px,48%)_1fr]"
                              : ""
                          }`}
                        >
                          <div
                            className={`aspect-[3/4] w-full overflow-hidden border-b border-white/10 bg-zinc-900 ${
                              isSplit
                                ? "sm:aspect-auto sm:min-h-[480px] sm:border-r sm:border-b-0"
                                : ""
                            }`}
                          >
                            <img
                              src={portraitUrl}
                              alt={`${displayName} — ${c.epithet}`}
                              className="h-full w-full object-cover object-top"
                              loading="lazy"
                            />
                          </div>
                          <div className="flex flex-col justify-between p-7 sm:p-8">
                            <div>
                              <p className="font-mono text-[11px] text-amber-200/80">
                                {c.role}
                              </p>
                              <h3 className="mt-3 font-sans text-3xl font-semibold text-white sm:text-4xl">
                                {displayName}
                              </h3>
                              <p className="mt-1 font-display text-lg italic text-white/60">
                                {c.epithet}
                              </p>
                              <p className="mt-5 text-sm leading-relaxed text-white/75">
                                {c.logline}
                              </p>
                              {c.narrative.backstorySummary && (
                                <p className="mt-3 text-xs leading-relaxed text-white/55">
                                  {c.narrative.backstorySummary}
                                </p>
                              )}
                            </div>
                            {c.voice.dialogueLines[0] && (
                              <p className="mt-6 border-t border-white/10 pt-4 font-display text-sm italic text-white/80">
                                “{c.voice.dialogueLines[0]}”
                              </p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {withoutPortraits.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
                      withoutPortraits.length === 2
                        ? "lg:grid-cols-2"
                        : "lg:grid-cols-3"
                    }`}
                  >
                    {withoutPortraits.map((c) => {
                      const displayName =
                        c.id === "char-08" ? "Bishop Makorokoro" : c.name;
                      return (
                        <article
                          key={c.id}
                          className="flex flex-col justify-between rounded-xl border border-white/10 bg-black p-7"
                        >
                          <div>
                            <p className="font-mono text-[11px] text-amber-200/80">
                              {c.role}
                            </p>
                            <h3 className="mt-3 font-sans text-2xl font-semibold text-white">
                              {displayName}
                            </h3>
                            <p className="mt-1 font-display text-base italic text-white/60">
                              {c.epithet}
                            </p>
                            <p className="mt-4 text-sm leading-relaxed text-white/70">
                              {c.logline}
                            </p>
                            {c.narrative.backstorySummary && (
                              <p className="mt-3 text-xs leading-relaxed text-white/50">
                                {c.narrative.backstorySummary}
                              </p>
                            )}
                          </div>
                          {c.voice.dialogueLines[0] && (
                            <p className="mt-5 border-t border-white/10 pt-4 font-display text-sm italic text-white/75">
                              “{c.voice.dialogueLines[0]}”
                            </p>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}

          {extendedCast.length > 0 && (
            <div className="mt-14 border-t border-white/10 pt-10">
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
                Antagonists, Allies &amp; Voices of the Burrows
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {extendedCast.map((c) => (
                  <article
                    key={c.id}
                    className="rounded-xl border border-white/10 bg-black/60 p-6"
                  >
                    <p className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                      {c.role}
                    </p>
                    <h3 className="mt-2 font-sans text-xl font-semibold text-white">
                      {c.name}
                    </h3>
                    <p className="text-xs italic text-amber-200/75">
                      {c.epithet}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-white/65">
                      {c.logline}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {iconicSpirits.length > 0 && (
            <div className="mt-14 border-t border-white/10 pt-10">
              <p className="font-mono text-[11px] tracking-[0.2em] text-amber-200/80 uppercase">
                Ancestral Echoes Inside the Chronosphere
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {iconicSpirits.map((spirit) => (
                  <article
                    key={spirit.id}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-black p-5"
                  >
                    <div>
                      <p className="font-mono text-[10px] text-white/50">
                        {spirit.era}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-medium text-white">
                        {spirit.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/65">
                        {spirit.summary}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-white/10 pt-3 font-display text-xs italic text-amber-200/85">
                      “{spirit.quote}”
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quiet Bridge CTA */}
      <section className="bg-black px-6 py-20">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-sans text-2xl font-semibold text-white sm:text-3xl">
              Walk the real places behind the lore.
            </h2>
            <p className="mt-2 text-sm text-white/60">
              See upcoming Travel Club expeditions or get early access to Season
              1.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenTravel}
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-[0.12em] text-black uppercase transition hover:bg-amber-100"
            >
              Explore Travel Club
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenMembership}
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition hover:border-white"
            >
              Membership Options
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
