import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { CharacterSheet } from "../types/character";
import { ShopProduct } from "../types/club";
import { SHOP_PRODUCTS } from "../data/clubCatalog";
import { RouteMap } from "./RouteMap";
import squadPosterImg from "../assets/images/squad_epic_group_shot_1798698213318.jpg";

type Loc = { id: string; name: string; district: string; caption: string };

type Props = {
  locations: Loc[];
  characters: CharacterSheet[];
  emailInputRef?: React.RefObject<HTMLInputElement | null>;
  onOpenWorld?: () => void;
  onOpenTravel?: () => void;
  onOpenShop?: () => void;
  onOpenMembership?: () => void;
  onNotify?: (message: string) => void;
};

const WAITLIST_KEY = "batc_trailer_waitlist_v1";

// Tight, jargon-free homepage crew hooks (full dossiers live on "The World" page).
const CREW_HOOKS: Record<string, { pillar: string; hook: string }> = {
  "char-01": {
    pillar: "The Soul · Miner & Strategist",
    hook: "A quiet underground miner who plays every heist three moves ahead. Haunted by visions of a lost city, his rare instinct for ancestral memory makes him the only man able to find Kwalanjani.",
  },
  "char-02": {
    pillar: "The Mind · Warrior-Linguist",
    hook: "Trained in silence by the elite Ahosi warriors, Fina moves like a blade and reads ancient ciphers like street signs. She never misses an exit, a lie, or a shot.",
  },
  "char-03": {
    pillar: "The Heart · Shield & Trickster",
    hook: "The towering last son of a legendary warrior line, carrying an iron shield, a spear, and a joke for every ambush. Unmatched in close combat, he steps into the fire so his crew makes it home.",
  },
  "char-04": {
    pillar: "The Spark · Tech Prodigy",
    hook: "A twelve-year-old street hacker and muralist who turns scrap metal into ghost-silent spy drones. What took the empire a billion dollars to lock down, Bytez cracks before the paint dries.",
  },
  "char-05": {
    pillar: "The Bridge · Insider Heir",
    hook: "Raised inside the empire’s gilded towers, fluent in every room’s unspoken power plays. When she uncovers the price behind her family’s throne, she becomes the crew’s deadliest insider.",
  },
  "char-06": {
    pillar: "The Vision · Star Navigator",
    hook: "An ageless navigator between worlds who reads the future in star-maps and living water. He arrives at the exact second destiny turns, carrying truths empires tried to drown.",
  },
  "char-07": {
    pillar: "The Voice · Sonic Weapon",
    hook: "A fearless teenage singer from the deep mines whose voice turns solid stone into a weapon. One note shatters surveillance glass, scrambles enemy drones, and wakes buried memory.",
  },
  "char-08": {
    pillar: "The High Seer · Council Architect",
    hook: "Born underground and crowned atop the Council, Makorokoro wields scripture, statecraft, and forbidden Kwanzite relics with chilling grace. Savior or sentinel depends on who is listening.",
  },
  "char-09": {
    pillar: "The Iron Enforcer · Field Commander",
    hook: "A ruthless commander leading the Surface Enforcers with cold precision and a glowing Kwanzite rifle. Unbeatable on orders—until an old memory tests his loyalty to the empire.",
  },
};

const FEATURED_PRODUCT_IDS = ["tap-01", "tap-07", "tap-09"];

function loadSavedWaitlist(): string | null {
  try {
    return localStorage.getItem(WAITLIST_KEY);
  } catch {
    return null;
  }
}

const GearSilhouette: React.FC<{ category: string; id: string }> = ({
  category,
  id,
}) => {
  if (category === "Hoodies & Sweats") {
    return (
      <svg viewBox="0 0 180 140" className="h-28 w-36" fill="none" aria-hidden="true">
        <path
          d="M66 24 C74 10, 106 10, 114 24 L132 34 L156 64 L136 74 L126 56 L126 122 L54 122 L54 56 L44 74 L24 64 L48 34 Z"
          fill="#18181b"
          stroke="#fcd34d"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <path d="M68 84 H112 V112 H68 Z" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="82" y1="30" x2="82" y2="54" stroke="#fcd34d" strokeOpacity="0.55" strokeWidth="1.2" />
        <line x1="98" y1="30" x2="98" y2="54" stroke="#fcd34d" strokeOpacity="0.55" strokeWidth="1.2" />
      </svg>
    );
  }
  if (category === "Bottoms" || id === "tap-09") {
    return (
      <svg viewBox="0 0 180 140" className="h-28 w-36" fill="none" aria-hidden="true">
        <path
          d="M58 18 H122 L134 124 H98 L90 58 L82 124 H46 Z"
          fill="#18181b"
          stroke="#10b981"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <line x1="56" y1="32" x2="124" y2="32" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="90" y1="32" x2="90" y2="58" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 140" className="h-28 w-36" fill="none" aria-hidden="true">
      <path
        d="M62 24 L90 36 L118 24 L152 46 L138 68 L122 58 L122 120 H58 V58 L42 68 L28 46 Z"
        fill="#18181b"
        stroke="#ffffff"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />
      <circle cx="90" cy="68" r="14" stroke="#fcd34d" strokeOpacity="0.65" strokeWidth="1.2" />
    </svg>
  );
};

export const HomePreview: React.FC<Props> = ({
  locations,
  characters,
  emailInputRef,
  onOpenWorld,
  onOpenTravel,
  onOpenShop,
  onOpenMembership,
  onNotify,
}) => {
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistError, setWaitlistError] = useState<string | null>(null);
  const [savedEmail, setSavedEmail] = useState<string | null>(() =>
    loadSavedWaitlist()
  );

  const crew = characters.slice(0, 9);
  const places = locations.slice(0, 3);

  const featuredProducts: ShopProduct[] = FEATURED_PRODUCT_IDS.map((id) =>
    SHOP_PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is ShopProduct => Boolean(p));

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = waitlistEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setWaitlistError("Please enter a valid email address.");
      return;
    }
    setWaitlistError(null);
    setSavedEmail(cleaned);
    try {
      localStorage.setItem(WAITLIST_KEY, cleaned);
    } catch {
      // Ignore storage errors
    }
    onNotify?.(`You're on the list — trailer alert set for ${cleaned}.`);
  };

  const scrollToWaitlist = () => {
    const el = document.getElementById("trailer-notify");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => {
        emailInputRef?.current?.focus();
      }, 450);
    }
  };

  return (
    <>
      {/* SECTION 2 — 3-IN-1 ECOSYSTEM STRIP */}
      <section
        id="ecosystem"
        className="border-b border-white/10 bg-zinc-950 px-6 py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            <div className="flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-amber-200/80 tabular-nums">
                  01. The Animated Series
                </p>
                <h2 className="mt-3 font-sans text-xl font-semibold text-white">
                  2D/3D Hybrid Sci-Fi Heist
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Season 1 in production. Follow Kamau’s crew as they uncover
                  buried empires across a divided African metropolis.
                </p>
              </div>
              {onOpenWorld && (
                <button
                  type="button"
                  onClick={onOpenWorld}
                  className="mt-5 inline-flex self-start items-center gap-1.5 text-xs font-medium text-white/80 underline-offset-4 hover:text-amber-200 hover:underline"
                >
                  Explore the world
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-col justify-between border-t border-white/10 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <div>
                <p className="font-mono text-xs text-amber-200/80 tabular-nums">
                  02. The Travel Club
                </p>
                <h2 className="mt-3 font-sans text-xl font-semibold text-white">
                  Small-Group Expeditions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Walk the real historical landmarks behind the show with local
                  historians, musicians, and filmmakers.
                </p>
              </div>
              {onOpenTravel && (
                <button
                  type="button"
                  onClick={onOpenTravel}
                  className="mt-5 inline-flex self-start items-center gap-1.5 text-xs font-medium text-white/80 underline-offset-4 hover:text-amber-200 hover:underline"
                >
                  See upcoming routes
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-col justify-between border-t border-white/10 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <div>
                <p className="font-mono text-xs text-amber-200/80 tabular-nums">
                  03. The Gear
                </p>
                <h2 className="mt-3 font-sans text-xl font-semibold text-white">
                  Cut-and-Sew Apparel
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Made-to-order hoodies, heavyweight tees, and travel packs
                  built for the journey.
                </p>
              </div>
              {onOpenShop && (
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="mt-5 inline-flex self-start items-center gap-1.5 text-xs font-medium text-white/80 underline-offset-4 hover:text-amber-200 hover:underline"
                >
                  Browse the shop
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2B — WHY WE'RE BUILDING THIS (2088 VS. REAL LIFE) */}
      <section
        id="the-why"
        className="border-b border-white/10 bg-[#050706] px-6 py-24 text-white"
      >
        <div className="mx-auto max-w-[1360px]">
          {/* Opening Hook */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.2em] text-emerald-300/80 uppercase">
                Why We’re Building This
              </p>
              <h2
                className="mt-3 max-w-2xl font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.06] font-normal tracking-[-0.02em] text-white"
                style={{ textWrap: "balance" }}
              >
                Stories told about us. Time to tell our own.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-lg text-sm leading-relaxed text-white/70 sm:text-[15px] sm:leading-7">
                We chose animation because myth travels further than a textbook.
                Building an owned universe with the craft, scale, and heart of a
                feature film lets the next generation step inside African
                history as heroes—not footnotes in someone else’s archive.
              </p>
            </div>
          </div>

          {/* Column Labels */}
          <div className="mt-14 hidden grid-cols-[1fr_48px_1fr] items-center gap-6 border-b border-white/12 pb-3 sm:grid">
            <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-300/80 uppercase">
              2088 · The World
            </p>
            <span aria-hidden="true" />
            <p className="font-mono text-[10px] tracking-[0.2em] text-amber-200/80 uppercase">
              Today · Real Life
            </p>
          </div>

          {/* Three Side-by-Side Mirror Contrasts */}
          <div className="divide-y divide-white/10 border-b border-white/10">
            {[
              {
                num: "01",
                storyTitle: "Kwanzite is mined as fuel",
                storyBody:
                  "Above ground, the Council burns ancestral memory to keep the towers glowing while calling it progress.",
                realTitle: "Heritage scattered far from home",
                realBody:
                  "From Benin Bronzes to sacred Ge’ez manuscripts, African brilliance has long been extracted and displayed behind distant glass.",
              },
              {
                num: "02",
                storyTitle: "The Surface forgets the Burrows",
                storyBody:
                  "Stacked shipping containers hide engineers, singers, and strategists who refuse to let their lineage fade.",
                realTitle: "Resilience beneath the headline",
                realBody:
                  "Every township, studio, and diaspora block keeps language, rhythm, and invention alive long before the world catches up.",
              },
              {
                num: "03",
                storyTitle: "Kwalanjani waits beneath the stone",
                storyBody:
                  "Kamau’s crew descends past rumor with a green torch to uncover the vault no empire could erase.",
                realTitle: "The journey back to the source",
                realBody:
                  "Our Travel Club walks the real cities—Dakar, Accra, Addis Ababa, Johannesburg—where that memory is still breathing.",
              },
            ].map((row) => (
              <div
                key={row.num}
                className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-[1fr_48px_1fr] sm:items-center sm:gap-6 sm:py-10"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-emerald-300/75 uppercase sm:hidden">
                    2088 · The World
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-3 sm:mt-0">
                    <span className="font-mono text-xs text-white/35 tabular-nums">
                      {row.num}
                    </span>
                    <h3 className="font-sans text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {row.storyTitle}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-white/62">
                    {row.storyBody}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center text-white/25 sm:flex"
                >
                  <span className="h-px w-full bg-gradient-to-r from-emerald-300/40 via-white/25 to-amber-200/40" />
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-amber-200/75 uppercase sm:hidden">
                    Today · Real Life
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-normal italic text-amber-100/95 sm:mt-0 sm:text-[22px]">
                    {row.realTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {row.realBody}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Bridge Line */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-white/75">
              Animation sparks curiosity. The archive restores the facts. The
              apparel carries the symbol. The journeys bring us back to the
              source.
            </p>
            {onOpenWorld && (
              <button
                type="button"
                onClick={onOpenWorld}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-emerald-300 underline-offset-4 transition hover:text-white hover:underline"
              >
                Explore the full lineage
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3 — THE WORLD & THE CREW (CONDENSED) */}
      <section
        id="home-preview-world"
        className="border-b border-white/10 bg-black px-6 py-24 text-white"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
                The World &amp; The Crew
              </p>
              <h2
                className="mt-3 max-w-2xl font-sans text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl"
                style={{ textWrap: "balance" }}
              >
                Three realms. Nine key figures.
              </h2>
            </div>
            {onOpenWorld && (
              <button
                type="button"
                onClick={onOpenWorld}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 text-xs font-medium text-amber-200/90 underline-offset-4 hover:text-white hover:underline"
              >
                Read full lore &amp; historical lineage
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* 3 World Zones */}
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-3">
            {places.map((loc) => (
              <article key={loc.id} className="bg-zinc-950 p-7 sm:p-8">
                <p className="text-xs text-white/45">{loc.district}</p>
                <h3 className="mt-3 font-display text-2xl font-medium text-white">
                  {loc.name}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/65">
                  {loc.caption}
                </p>
              </article>
            ))}
          </div>

          {/* Epic Squad Key Art Poster */}
          <figure className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={squadPosterImg}
                alt="Epic group portrait of Bytez, Sana, Fina, Kamau, Bishop Makorokoro, Zulu, and Nommo standing inside Kwalanjani"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-6 py-3.5 text-xs text-white/55">
              <span>The Squad in Kwalanjani</span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-emerald-300/80 uppercase">
                Bytez · Sana · Fina · Kamau · Bishop Makorokoro · Zulu · Nommo
              </span>
            </figcaption>
          </figure>

          {/* 6 Condensed Crew Cards — Featured Big Portraits + Balanced Remaining Crew */}
          {(() => {
            const withPortraits = crew.filter(
              (c) => Boolean(c.finalImageUrl || c.draftImageUrl)
            );
            const withoutPortraits = crew.filter(
              (c) => !(c.finalImageUrl || c.draftImageUrl)
            );

            return (
              <div className="mt-16 space-y-12">
                {withPortraits.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-8 ${
                      withPortraits.length === 2 || withPortraits.length === 4
                        ? "lg:grid-cols-2"
                        : "md:grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {withPortraits.map((c) => {
                      const condensed = CREW_HOOKS[c.id];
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
                          className={`grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 ${
                            isWideFeature
                              ? "md:col-span-2 lg:col-span-3 sm:grid-cols-[minmax(300px,42%)_1fr]"
                              : isSplit
                              ? "sm:grid-cols-[minmax(240px,48%)_1fr]"
                              : ""
                          }`}
                        >
                          <div
                            className={`aspect-[3/4] w-full overflow-hidden border-b border-white/10 bg-zinc-900 ${
                              isSplit
                                ? "sm:aspect-auto sm:min-h-[420px] sm:border-r sm:border-b-0"
                                : ""
                            }`}
                          >
                            <img
                              src={portraitUrl}
                              alt={displayName}
                              className="h-full w-full object-cover object-top"
                              loading="lazy"
                            />
                          </div>
                          <div className="flex flex-col justify-between p-7 sm:p-8">
                            <div>
                              <p className="font-mono text-[11px] tracking-[0.14em] text-amber-200/85 uppercase">
                                {condensed ? condensed.pillar : c.epithet}
                              </p>
                              <h3 className="mt-3 font-sans text-3xl font-semibold text-white sm:text-4xl">
                                {displayName}
                              </h3>
                              <p className="mt-1 font-display text-lg italic text-white/55">
                                {c.epithet}
                              </p>
                              <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                                {condensed ? condensed.hook : c.logline}
                              </p>
                            </div>
                            {onOpenWorld && (
                              <button
                                type="button"
                                onClick={onOpenWorld}
                                className="mt-6 inline-flex self-start items-center gap-1.5 text-xs font-medium text-amber-200/90 underline-offset-4 hover:text-white hover:underline"
                              >
                                Full dossier
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {withoutPortraits.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 ${
                      withoutPortraits.length === 2
                        ? "lg:grid-cols-2"
                        : "lg:grid-cols-3"
                    }`}
                  >
                    {withoutPortraits.map((c) => {
                      const condensed = CREW_HOOKS[c.id];
                      const displayName =
                        c.id === "char-08" ? "Bishop Makorokoro" : c.name;
                      return (
                        <article
                          key={c.id}
                          className="border-t border-white/10 pt-6"
                        >
                          <p className="font-mono text-[11px] text-amber-200/80">
                            {condensed ? condensed.pillar : c.epithet}
                          </p>
                          <h3 className="mt-2 font-sans text-2xl font-semibold text-white">
                            {displayName}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                            {condensed ? condensed.hook : c.logline}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* SECTION 4 — TRAILER & "ANT'S WAY" PHILOSOPHY (PAIRED WITH EMAIL CAPTURE) */}
      <section
        id="trailer-notify"
        className="border-b border-white/10 bg-zinc-950 px-6 py-24 text-white scroll-mt-24"
      >
        <div className="mx-auto grid max-w-[1360px] items-stretch gap-10 lg:grid-cols-[1.15fr_1fr]">
          {/* Trailer + Waitlist Card */}
          <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black p-8 sm:p-12">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_20%,#7c2d12_0%,transparent_55%),radial-gradient(ellipse_at_85%_85%,#064e3b_0%,transparent_55%)] opacity-60" />
            <div className="bant-grain absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay" />

            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-amber-200/85 uppercase">
                Official Trailer · Coming Soon
              </p>
              <h2
                className="mt-4 font-sans text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl"
                style={{ textWrap: "balance" }}
              >
                Watch the first look first.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                The pilot teaser is in production. Join the free list for the
                trailer drop, early screening invites, and first-look art.
              </p>
            </div>

            {savedEmail ? (
              <div className="mt-10 rounded-xl border border-emerald-400/30 bg-emerald-950/50 p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-emerald-200">
                  <Check className="h-4 w-4 shrink-0" />
                  You’re on the early access list.
                </p>
                <p className="mt-1.5 text-xs text-white/70">
                  We’ll send the trailer release and screening invite to{" "}
                  <span className="font-mono text-white">{savedEmail}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSavedEmail(null);
                    setWaitlistEmail("");
                    try {
                      localStorage.removeItem(WAITLIST_KEY);
                    } catch {
                      // Ignore
                    }
                  }}
                  className="mt-3 text-xs text-amber-200/90 underline-offset-4 hover:underline"
                >
                  Use a different email
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleWaitlistSubmit}
                className="mt-10 max-w-md space-y-3"
                noValidate
              >
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="waitlist-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    ref={emailInputRef}
                    id="waitlist-email"
                    type="email"
                    value={waitlistEmail}
                    onChange={(e) => {
                      setWaitlistEmail(e.target.value);
                      if (waitlistError) setWaitlistError(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full flex-1 rounded-full border border-white/25 bg-black/70 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-amber-200 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-[0.12em] text-black uppercase transition hover:bg-amber-100"
                  >
                    Notify Me
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                {waitlistError && (
                  <p className="pl-2 text-xs text-red-300">{waitlistError}</p>
                )}
                <p className="pl-2 text-xs text-white/45">
                  Free early access · No spam · Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>

          {/* The Ant's Way Manifesto */}
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-black p-8 sm:p-10">
            <figure className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
              <img
                src="/characters/king-solomon-ant.jpg"
                alt="King Solomon Ant, a crowned ant ruler in a robe, holding a scroll"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
                The Ant’s Way
              </p>
              <blockquote className="mt-4 font-display text-2xl leading-snug italic text-white/90 sm:text-3xl">
                “Go to the ant… consider her ways, and be wise.”
              </blockquote>
              <p className="mt-3 text-xs text-amber-200/80">
                Proverbs 6:6 (KJV)
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/65">
                Build in the quiet season. Move together. Protect the stories
                worth carrying forward.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — REAL-WORLD TRAVEL & GEAR PREVIEW */}
      <section className="border-b border-white/10 bg-black px-6 py-24 text-white">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
            {/* Route Map Preview */}
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
                Real-World Travel
              </p>
              <h2
                className="mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
                style={{ textWrap: "balance" }}
              >
                Dakar → Accra → Addis Ababa → Johannesburg
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
                Small-group cultural expeditions led by local historians,
                animators, and musicians to the real sites behind Season 1.
              </p>
              {onOpenTravel && (
                <button
                  type="button"
                  onClick={onOpenTravel}
                  className="mt-6 inline-flex whitespace-nowrap items-center gap-2 text-xs font-semibold tracking-[0.12em] text-amber-200 uppercase underline-offset-4 hover:text-white hover:underline"
                >
                  See the routes
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-6">
                <RouteMap dark />
              </div>
            </div>

            {/* 3 Featured Product Cards */}
            <div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
                    Featured Gear
                  </p>
                  <h2 className="mt-2 font-sans text-2xl font-semibold text-white sm:text-3xl">
                    Made for the journey.
                  </h2>
                </div>
                {onOpenShop && (
                  <button
                    type="button"
                    onClick={onOpenShop}
                    className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 text-xs font-medium text-white/80 underline-offset-4 hover:text-amber-200 hover:underline"
                  >
                    Shop all
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {featuredProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={onOpenShop}
                    className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-950 text-left transition-colors hover:border-amber-200/40"
                  >
                    <div className="flex aspect-[4/5] w-full items-center justify-center border-b border-white/10 bg-gradient-to-b from-zinc-900 to-black p-6">
                      <GearSilhouette
                        category={product.category}
                        id={product.id}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <p className="text-[11px] text-white/45">
                          {product.category}
                        </p>
                        <h3 className="mt-1 line-clamp-2 text-sm font-medium text-white group-hover:text-amber-200">
                          {product.name}
                        </h3>
                      </div>
                      <p className="mt-3 font-mono text-xs text-white/80 tabular-nums">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-white/45">
                Made-to-order apparel · Previewing the inaugural collection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — FINAL MEMBERSHIP CTA (FREE VS. LAUNCH TIERS) */}
      <section className="bg-zinc-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-[1360px]">
          <div className="rounded-2xl border border-white/10 bg-black p-8 sm:p-14">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] tracking-[0.22em] text-amber-200/85 uppercase">
                Pre-Launch Access
              </p>
              <h2
                className="mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl"
                style={{ textWrap: "balance" }}
              >
                Join the Club — Free Early Access
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                Start free while Season 1 is in production. Upgrade later only
                if you want expedition credits and shop discounts.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs text-emerald-300 uppercase">
                  Today · Free
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                  <li>Official trailer drop notification</li>
                  <li>Invites to early pilot screenings &amp; creator Q&amp;As</li>
                  <li>Priority waitlist for inaugural 2026 travel routes</li>
                </ul>
              </div>
              <div>
                <p className="font-mono text-xs text-white/50 uppercase">
                  When Season 1 &amp; Trips Launch · Optional Paid Passes
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/60">
                  <li>10–20% member savings on Shop apparel</li>
                  <li>$250–$600 annual Travel Club expedition credits</li>
                  <li>Private animatics, table reads &amp; Founding credits</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToWaitlist}
                className="inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-black uppercase transition hover:bg-amber-100"
              >
                Get Free Early Access
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              {onOpenMembership && (
                <button
                  type="button"
                  onClick={onOpenMembership}
                  className="inline-flex whitespace-nowrap items-center gap-2 px-4 py-3.5 text-xs font-medium text-white/70 underline-offset-4 hover:text-white hover:underline"
                >
                  Compare optional Member Passes
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
