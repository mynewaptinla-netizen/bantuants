import React, { useEffect, useMemo, useRef, useState } from "react";
import { RouteMap } from "./RouteMap";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Film,
  Maximize2,
  Pencil,
  Plus,
  Radio,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { CharacterSheet, STAGE_LABELS } from "../types/character";
import { StoryworldBible, WorldLocation } from "../types/storyworld";
import {
  cmToFeetInches,
  compressImageFile,
  formatIndex,
} from "../utils/storage";
import {
  CharacterPlateArtwork,
  HeroKeyArtBackdrop,
  LocationPlateArtwork,
} from "./WorldPlateArtwork";
import { CastMatrixView } from "./CastMatrixView";
import { RosterView } from "./RosterView";
import { SheetEditorView } from "./SheetEditorView";
import { DraftEnhanceView } from "./DraftEnhanceView";

export type StoryworldCastTab =
  | "showcase"
  | "matrix"
  | "roster"
  | "sheet"
  | "compare";

const CAST_STUDIO_TABS: Array<{ id: StoryworldCastTab; label: string }> = [
  { id: "showcase", label: "Ensemble Showcase" },
  { id: "matrix", label: "Cast Matrix" },
  { id: "roster", label: "Full Roster" },
  { id: "sheet", label: "Active Sheet" },
  { id: "compare", label: "Compare Draft" },
];

interface FilmHomeViewProps {
  storyworld: StoryworldBible;
  characters: CharacterSheet[];
  activeCharacter?: CharacterSheet;
  studioTab: StoryworldCastTab;
  onChangeStudioTab: (tab: StoryworldCastTab) => void;
  onSetActiveCharacterId: (id: string) => void;
  onUpdateCharacter: (updated: CharacterSheet) => void;
  onAddCharacter: () => void;
  onDuplicateCharacter: (char: CharacterSheet) => void;
  onDeleteCharacter: (id: string) => void;
  onImportRoster: (imported: CharacterSheet[]) => void;
  onResetStarterCast: () => void;
  onUpdateStoryworld: (updated: StoryworldBible) => void;
  onResetStoryworld: () => void;
  onOpenRoster: () => void;
  onSelectCharacter: (id: string) => void;
  onOpenCompare: (id: string) => void;
  onOpenMatrix: () => void;
  onOpenShop?: () => void;
  onOpenTravel?: () => void;
  onOpenMembership?: () => void;
  onNotify: (message: string) => void;
}

type LookbookSlide = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  caption: string;
  imageUrl: string | null;
  kind: "hero" | "location" | "character";
  location?: WorldLocation;
  character?: CharacterSheet;
};

export const FilmHomeView: React.FC<FilmHomeViewProps> = ({
  storyworld,
  characters,
  activeCharacter,
  studioTab,
  onChangeStudioTab,
  onSetActiveCharacterId,
  onUpdateCharacter,
  onAddCharacter,
  onDuplicateCharacter,
  onDeleteCharacter,
  onImportRoster,
  onResetStarterCast,
  onUpdateStoryworld,
  onResetStoryworld,
  onOpenRoster,
  onSelectCharacter,
  onOpenCompare,
  onOpenMatrix,
  onOpenShop,
  onOpenTravel,
  onOpenMembership,
  onNotify,
}) => {
  const [activeActId, setActiveActId] = useState<string>(
    storyworld.acts[0]?.id || "act-1"
  );
  const [activeLocationId, setActiveLocationId] = useState<string>(
    storyworld.locations[0]?.id || "loc-underground"
  );
  const [editorOpen, setEditorOpen] = useState(false);
  // Reveal journey sections as they scroll into view (static when reduced motion is on).
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  // Studio controls are for the owner only. Visitors don't see them unless the URL has ?studio=1.
  const isOwnerView =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("studio") === "1";
  const [teaserOpen, setTeaserOpen] = useState(false);
  const [lookbookIndex, setLookbookIndex] = useState<number | null>(null);
  const [modalCharacterId, setModalCharacterId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Join the Movement form state
  const [joinEmail, setJoinEmail] = useState("");
  const [joinRole, setJoinRole] = useState("Community & Screenings");
  const [joinError, setJoinError] = useState<string | null>(null);
  const [joinSubmitted, setJoinSubmitted] = useState(false);

  const heroUploadRef = useRef<HTMLInputElement>(null);
  const locationUploadRef = useRef<HTMLInputElement>(null);
  const [uploadingLocId, setUploadingLocId] = useState<string | null>(null);

  const activeAct =
    storyworld.acts.find((a) => a.id === activeActId) || storyworld.acts[0];
  const activeLocation =
    storyworld.locations.find((l) => l.id === activeLocationId) ||
    storyworld.locations[0];

  const principalCast = useMemo(() => characters.slice(0, 7), [characters]);
  const extendedCast = useMemo(() => characters.slice(7), [characters]);

  const modalCharacterIndex = useMemo(
    () =>
      modalCharacterId
        ? characters.findIndex((c) => c.id === modalCharacterId)
        : -1,
    [characters, modalCharacterId]
  );
  const modalCharacter =
    modalCharacterIndex >= 0 ? characters[modalCharacterIndex] : null;

  const lookbookSlides: LookbookSlide[] = useMemo(() => {
    const slides: LookbookSlide[] = [
      {
        id: "slide-hero",
        label: "KEY ART · 01",
        title: storyworld.title,
        subtitle: storyworld.subtitle || storyworld.settingName,
        caption: storyworld.heroCaption,
        imageUrl: storyworld.heroImageUrl,
        kind: "hero",
      },
    ];
    storyworld.locations.forEach((loc, i) => {
      slides.push({
        id: `slide-${loc.id}`,
        label: `WORLD PLATE · ${formatIndex(i + 1)}`,
        title: loc.name,
        subtitle: `${loc.district} · ${loc.elevation}`,
        caption: loc.caption,
        imageUrl: loc.imageUrl,
        kind: "location",
        location: loc,
      });
    });
    characters.forEach((c) => {
      slides.push({
        id: `slide-${c.id}`,
        label: `CHARACTER PLATE · ${formatIndex(c.index)}`,
        title: c.name,
        subtitle: `${c.epithet} · ${c.role}`,
        caption: c.logline,
        imageUrl: c.finalImageUrl || c.draftImageUrl,
        kind: "character",
        character: c,
      });
    });
    return slides;
  }, [storyworld, characters]);

  // Keyboard handlers for Lookbook, Character Dossier Modal, Teaser Modal, and Editor Drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lookbookIndex !== null) {
        if (e.key === "Escape") setLookbookIndex(null);
        if (e.key === "ArrowRight") {
          setLookbookIndex((prev) =>
            prev === null ? null : (prev + 1) % lookbookSlides.length
          );
        }
        if (e.key === "ArrowLeft") {
          setLookbookIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + lookbookSlides.length) % lookbookSlides.length
          );
        }
        return;
      }

      if (modalCharacterIndex >= 0) {
        if (e.key === "Escape") setModalCharacterId(null);
        if (e.key === "ArrowRight") {
          const next = characters[(modalCharacterIndex + 1) % characters.length];
          if (next) setModalCharacterId(next.id);
        }
        if (e.key === "ArrowLeft") {
          const prev =
            characters[
              (modalCharacterIndex - 1 + characters.length) % characters.length
            ];
          if (prev) setModalCharacterId(prev.id);
        }
        return;
      }

      if (teaserOpen && e.key === "Escape") {
        setTeaserOpen(false);
        return;
      }

      if (editorOpen && e.key === "Escape") {
        setEditorOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    lookbookIndex,
    lookbookSlides.length,
    modalCharacterIndex,
    characters,
    teaserOpen,
    editorOpen,
  ]);

  const handleHeroUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const { dataUrl } = await compressImageFile(file, 1600, 0.88);
      onUpdateStoryworld({ ...storyworld, heroImageUrl: dataUrl });
      onNotify("Updated series key art.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Could not load image.");
    }
  };

  const handleLocationUpload = async (
    locId: string,
    file: File | undefined
  ) => {
    if (!file) return;
    try {
      const { dataUrl } = await compressImageFile(file, 1400, 0.86);
      onUpdateStoryworld({
        ...storyworld,
        locations: storyworld.locations.map((l) =>
          l.id === locId ? { ...l, imageUrl: dataUrl } : l
        ),
      });
      onNotify("Updated location concept plate.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Could not load image.");
    }
  };

  const updateField = <K extends keyof StoryworldBible>(
    key: K,
    value: StoryworldBible[K]
  ) => {
    onUpdateStoryworld({ ...storyworld, [key]: value });
  };

  const updateAct = (
    actId: string,
    patch: Partial<StoryworldBible["acts"][number]>
  ) => {
    onUpdateStoryworld({
      ...storyworld,
      acts: storyworld.acts.map((a) =>
        a.id === actId ? { ...a, ...patch } : a
      ),
    });
  };

  const updateLocation = (locId: string, patch: Partial<WorldLocation>) => {
    onUpdateStoryworld({
      ...storyworld,
      locations: storyworld.locations.map((l) =>
        l.id === locId ? { ...l, ...patch } : l
      ),
    });
  };

  const updatePillar = (
    pillarId: string,
    patch: Partial<StoryworldBible["pillars"][number]>
  ) => {
    onUpdateStoryworld({
      ...storyworld,
      pillars: storyworld.pillars.map((p) =>
        p.id === pillarId ? { ...p, ...patch } : p
      ),
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = joinEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setJoinError("Please enter a valid email address to join the dispatch.");
      return;
    }
    setJoinError(null);
    setJoinSubmitted(true);
    onNotify(`Added ${cleaned} to the Radio Kwalanjani dispatch list.`);
  };

  const activeSlide =
    lookbookIndex !== null ? lookbookSlides[lookbookIndex] : null;

  const episodes = storyworld.episodes || [];
  const iconicSpirits = storyworld.iconicSpirits || [];
  const factions = storyworld.factions || [];
  const productionPhases = storyworld.productionPhases || [];
  const movementPillars = storyworld.movementPillars || [];
  const pilotTeaser = storyworld.pilotTeaser;

  return (
    <div className="bg-[#F8F8F7] text-[#18181B]">
      {/* ============================================================
          HERO — EDITORIAL SPLIT KEY ART & BILLING BLOCK
      ============================================================ */}
      <section className="border-b border-zinc-200 bg-[#F8F8F7]">
        <div className="mx-auto max-w-[1360px] px-6 pt-12 pb-12 sm:pt-16 sm:pb-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Series Typography & Action Controls */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.2em] text-emerald-700 uppercase">
                {storyworld.billingLine}
              </p>

              <h1
                className="mt-4 font-display text-5xl font-medium tracking-[-0.025em] text-zinc-900 sm:text-6xl lg:text-[4.5rem] lg:leading-[1.02]"
                style={{ textWrap: "balance" }}
              >
                {storyworld.title}
              </h1>

              {storyworld.subtitle && (
                <p className="mt-2 font-display text-2xl font-normal tracking-tight text-amber-800 sm:text-3xl">
                  {storyworld.subtitle}
                </p>
              )}

              <p className="mt-5 font-display text-xl italic text-zinc-700 sm:text-2xl">
                “{storyworld.tagline}”
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base sm:leading-relaxed">
                {storyworld.logline}
              </p>

              {/* Primary & Secondary Storyworld Controls */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("the-story")}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-5 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-emerald-800"
                >
                  Begin the Journey
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("cast-ensemble")}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-zinc-900 px-5 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
                >
                  Explore the Cast
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>

                {pilotTeaser && (
                  <button
                    type="button"
                    onClick={() => setTeaserOpen(true)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-300 bg-emerald-50 px-5 py-3 text-xs font-semibold tracking-wide text-emerald-900 uppercase transition-colors hover:border-emerald-500 hover:bg-emerald-100"
                  >
                    <Radio className="h-3.5 w-3.5" />
                    Read Pilot Teaser
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setLookbookIndex(0)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-5 py-3 text-xs font-medium tracking-wide text-zinc-800 uppercase transition-colors hover:border-zinc-400 hover:bg-zinc-50"
                >
                  <Film className="h-3.5 w-3.5" />
                  Lookbook Reel ({lookbookSlides.length})
                </button>

                {isOwnerView && (
                  <button
                    type="button"
                    onClick={() => setEditorOpen(true)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-transparent px-4 py-3 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Story Bible
                  </button>
                )}
              </div>
            </div>

            {/* Right: Framed Key Art Plate */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3EFE6]">
                  {storyworld.heroImageUrl ? (
                    <img
                      src={storyworld.heroImageUrl}
                      alt={`${storyworld.title} key art`}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <HeroKeyArtBackdrop />
                  )}

                  <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                    {isOwnerView && (<button
                      type="button"
                      onClick={() => heroUploadRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white/92 px-2.5 py-1.5 text-xs font-medium text-zinc-800 backdrop-blur-xs transition-colors hover:bg-white"
                    >
                      <Upload className="h-3 w-3" />
                      {storyworld.heroImageUrl ? "Replace" : "Upload Key Art"}
                    </button>)}
                    <button
                      type="button"
                      onClick={() => setLookbookIndex(0)}
                      aria-label="Inspect key art fullscreen"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white/92 text-zinc-800 backdrop-blur-xs transition-colors hover:bg-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 bg-white px-5 py-3.5 text-xs text-zinc-600">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-emerald-700 uppercase">
                    Key Visual · {storyworld.aspectRatio}
                  </span>
                  <span className="truncate">{storyworld.heroCaption}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Production Spec Bar */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-500 uppercase">
                Format
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-900">
                {storyworld.format}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-500 uppercase">
                Genre
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-900">
                {storyworld.genre}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-500 uppercase">
                Season Run
              </p>
              <p className="mt-1 font-mono text-sm text-zinc-900 tabular-nums">
                {storyworld.runtimeEstimate}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-500 uppercase">
                World Era
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-900">
                {storyworld.settingName}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 01 — THE STORY, THREE-ACT SPINE & SEASON 1 EPISODES
      ============================================================ */}
      <section
        id="the-story"
        className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-24"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Synopsis & Creator Statement */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
              Chapter 1 · The Story
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium tracking-tight text-zinc-900 sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Above ground, they govern. Below ground, they remember.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-[15px] sm:leading-7">
              {storyworld.synopsis
                .split(/\n\n+/)
                .filter(Boolean)
                .map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
                Creator’s Note · {storyworld.creatorCredit || "Seth Amoako-Kena"}
              </p>
              <p className="mt-3 font-display text-base italic leading-relaxed text-stone-700">
                “{storyworld.directorStatement}”
              </p>
            </div>
          </div>

          {/* Right: Interactive Three-Act Spine */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
              <p className="font-mono text-xs tracking-[0.16em] text-zinc-500 uppercase">
                Three-Act Season Spine
              </p>
              <div className="flex items-center gap-1.5">
                {storyworld.acts.map((act) => {
                  const isActive = activeAct?.id === act.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setActiveActId(act.id)}
                      className={`whitespace-nowrap rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors ${
                        isActive
                          ? "bg-zinc-900 font-medium text-white"
                          : "border border-zinc-300 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900"
                      }`}
                    >
                      {act.numeral}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeAct && (
              <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-7 shadow-xs sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs tracking-[0.16em] text-emerald-700 uppercase">
                    {activeAct.numeral}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {activeAct.setting}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-zinc-900">
                  {activeAct.title}
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-[15px] sm:leading-7">
                  {activeAct.summary}
                </p>

                <div className="mt-7 border-t border-zinc-200 pt-5">
                  <p className="font-mono text-[11px] tracking-[0.15em] text-zinc-500 uppercase">
                    Dramatic Stakes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">
                    {activeAct.stakes}
                  </p>
                </div>

                {/* Linked Characters in this Act */}
                <div className="mt-7 border-t border-zinc-200 pt-5">
                  <p className="font-mono text-[11px] tracking-[0.15em] text-zinc-500 uppercase">
                    Key Characters in {activeAct.numeral}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeAct.featuredCharacterIds.map((cid) => {
                      const char = characters.find((c) => c.id === cid);
                      if (!char) return null;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => setModalCharacterId(char.id)}
                          className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-[#F8F8F7] px-3 py-1.5 text-xs text-zinc-800 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-950"
                        >
                          <span className="font-mono text-[11px] text-emerald-700">
                            {formatIndex(char.index)}
                          </span>
                          <span>{char.name}</span>
                          <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Quick Story Arc Strip */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {storyworld.acts.map((act) => {
                const isActive = activeAct?.id === act.id;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => setActiveActId(act.id)}
                    className={`rounded-lg border p-4 text-left transition-colors ${
                      isActive
                        ? "border-amber-700/60 bg-white shadow-xs"
                        : "border-zinc-200 bg-white/60 hover:border-zinc-300 hover:bg-white"
                    }`}
                  >
                    <p className="font-mono text-[11px] text-amber-800">
                      {act.numeral}
                    </p>
                    <p className="mt-1 font-display text-base font-medium text-zinc-900">
                      {act.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                      {act.setting}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Season 1 Episode Blueprint */}
        {episodes.length > 0 && (
          <div className="mt-20 border-t border-zinc-200 pt-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">
                  Season 1 Blueprint · {episodes.length} Episodes
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl">
                  From the Magdala vaults to the gates of Kwalanjani.
                </h3>
              </div>
              {pilotTeaser && (
                <button
                  type="button"
                  onClick={() => setTeaserOpen(true)}
                  className="inline-flex items-center gap-2 self-start text-xs font-medium text-amber-800 transition-colors hover:text-zinc-900 sm:self-auto"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Read Pilot Cold Open Excerpt
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {episodes.map((ep) => (
                <article
                  key={ep.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                      <span className="text-emerald-700">
                        EPISODE {ep.number}
                      </span>
                      <span>{ep.theme}</span>
                    </div>
                    <h4 className="mt-2.5 font-display text-xl font-medium text-zinc-900">
                      {ep.title}
                    </h4>
                    <p className="mt-1 text-xs text-amber-800">{ep.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {ep.logline}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ============================================================
          SECTION 02 — THE STORYWORLD ATLAS, LORE PILLARS & FACTIONS
      ============================================================ */}
      <section
        id="storyworld-atlas"
        className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-24"
      >
        <div className="flex flex-col gap-4 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
              Chapter 2 · The Storyworld Atlas
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium tracking-tight text-zinc-900 sm:text-5xl"
              style={{ textWrap: "balance" }}
            >
              Two stacked worlds. One buried civilization.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
            Explore the subterranean shipping-container township, the gilded
            Heights of the Prosperity Council, the overseas Magdala vaults, and
            the mythical city of Kwalanjani.
          </p>
        </div>

        {/* Location Selector + Widescreen Visual Plate */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Location List */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            {storyworld.locations.map((loc, idx) => {
              const isActive = activeLocation?.id === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveLocationId(loc.id)}
                  className={`flex flex-col gap-1.5 rounded-xl border p-5 text-left transition-colors ${
                    isActive
                      ? "border-emerald-600 bg-white shadow-xs"
                      : "border-zinc-200 bg-white/60 hover:border-zinc-300 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                    <span className={isActive ? "text-emerald-700 font-semibold" : ""}>
                      PLATE {formatIndex(idx + 1)}
                    </span>
                    <span>{loc.elevation}</span>
                  </div>
                  <p className="font-display text-xl font-medium text-zinc-900">
                    {loc.name}
                  </p>
                  <p className="text-xs text-zinc-500">{loc.district}</p>
                </button>
              );
            })}
          </div>

          {/* Active Location Showcase */}
          {activeLocation && (
            <div className="flex flex-col gap-6 lg:col-span-8">
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs">
                <div className="group relative aspect-[16/9] w-full overflow-hidden bg-[#F3EFE6]">
                  {activeLocation.imageUrl ? (
                    <img
                      src={activeLocation.imageUrl}
                      alt={activeLocation.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <LocationPlateArtwork location={activeLocation} />
                  )}

                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    {isOwnerView && (<button
                      type="button"
                      onClick={() => {
                        setUploadingLocId(activeLocation.id);
                        locationUploadRef.current?.click();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white/92 px-3 py-1.5 text-xs font-medium text-zinc-800 backdrop-blur-xs transition-colors hover:bg-white"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      {activeLocation.imageUrl ? "Replace Plate" : "Upload Plate"}
                    </button>)}
                    <button
                      type="button"
                      onClick={() => {
                        const idx = lookbookSlides.findIndex(
                          (s) => s.id === `slide-${activeLocation.id}`
                        );
                        if (idx >= 0) setLookbookIndex(idx);
                      }}
                      aria-label="Inspect location fullscreen"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-white/92 text-zinc-800 backdrop-blur-xs transition-colors hover:bg-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="border-t border-zinc-200 bg-white px-6 py-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-emerald-700">
                    <span className="inline-flex items-center gap-1">
                      <Compass className="h-3 w-3" />
                      {activeLocation.coordinates}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeLocation.elevation}</span>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm text-zinc-600">
                    {activeLocation.caption}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 rounded-xl border border-zinc-200 bg-white p-6 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <h3 className="font-display text-2xl font-medium text-zinc-900">
                    {activeLocation.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {activeLocation.description}
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-5 border-t border-zinc-200 pt-5 sm:col-span-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.15em] text-zinc-500 uppercase">
                      Visual Atmosphere
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
                      {activeLocation.atmosphericNote}
                    </p>
                  </div>

                  {activeLocation.residentCharacterIds.length > 0 && (
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.15em] text-zinc-500 uppercase">
                        Anchored Cast
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {activeLocation.residentCharacterIds.map((cid) => {
                          const char = characters.find((c) => c.id === cid);
                          if (!char) return null;
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => setModalCharacterId(char.id)}
                              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-[#F8F8F7] px-2.5 py-1 text-xs text-zinc-800 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-950"
                            >
                              <span>{char.name}</span>
                              <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* World Rules & Lore Pillars */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {storyworld.pillars.map((pillar) => (
            <div key={pillar.id} className="flex flex-col gap-2.5">
              <span className="font-mono text-xs text-emerald-700">
                {pillar.number}
              </span>
              <h3 className="font-display text-xl font-medium text-zinc-900">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Factions & Power Architecture */}
        {factions.length > 0 && (
          <div className="mt-16 border-t border-zinc-200 pt-12">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
              Factions & Power Structure
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {factions.map((fac) => (
                <div
                  key={fac.id}
                  className="rounded-xl border border-zinc-200 bg-white p-5"
                >
                  <p className="font-mono text-[11px] text-amber-800">
                    {fac.realm} · {fac.stance}
                  </p>
                  <h4 className="mt-2 font-display text-lg font-medium text-zinc-900">
                    {fac.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    {fac.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ============================================================
          SECTION 03 — CAST & EMBEDDED PRODUCTION STUDIO
      ============================================================ */}
      <section
        id="cast-ensemble"
        className="mx-auto max-w-[1360px] scroll-mt-20 border-b border-zinc-200 px-6 py-24"
      >
        <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
              Chapter 2 · The Characters · {characters.length} Sheets
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium tracking-tight text-zinc-900 sm:text-5xl"
              style={{ textWrap: "balance" }}
            >
              {isOwnerView
                ? "The Spiritual Seven, the Enforcers, and the Cast Studio."
                : "The Spiritual Seven, the Enforcers, and the full cast."}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {isOwnerView
                ? "Explore the full cast showcase or switch directly into the production studio tools—Cast Matrix, Full Roster, Active Sheet, and Draft Compare—right inside the storyworld."
                : "Meet every character in the storyworld: their roles, their designs, and where they fit in the story."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isOwnerView && (<button
              type="button"
              onClick={onAddCharacter}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              <Plus className="h-3.5 w-3.5" />
              New Character
            </button>)}
          </div>
        </div>

        {/* Embedded Cast Studio Tab Bar */}
        {isOwnerView && (<div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200 py-3">
          <div
            role="tablist"
            aria-label="Cast Studio modes"
            className="flex items-center gap-1.5 overflow-x-auto"
          >
            {CAST_STUDIO_TABS.map((tab) => {
              const isActive = studioTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeStudioTab(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-700 text-white font-semibold"
                      : "text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeCharacter && studioTab !== "showcase" && (
            <p className="font-mono text-xs text-zinc-500">
              Active Sheet:{" "}
              <span className="font-medium text-zinc-900">
                {activeCharacter.name}
              </span>
            </p>
          )}
        </div>)}

        {/* Embedded Studio Workspace */}
        {studioTab !== "showcase" ? (
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white text-[#18181B] shadow-xs">
            {studioTab === "matrix" && (
              <CastMatrixView
                characters={characters}
                onSelectCharacter={(id) => {
                  onSetActiveCharacterId(id);
                  onChangeStudioTab("sheet");
                }}
                onUpdateCharacter={onUpdateCharacter}
                onNotify={onNotify}
              />
            )}

            {studioTab === "roster" && (
              <RosterView
                characters={characters}
                onSelectCharacter={(id) => {
                  onSetActiveCharacterId(id);
                  onChangeStudioTab("sheet");
                }}
                onOpenCompare={(id) => {
                  onSetActiveCharacterId(id);
                  onChangeStudioTab("compare");
                }}
                onAddCharacter={onAddCharacter}
                onImportRoster={onImportRoster}
                onResetStarter={onResetStarterCast}
              />
            )}

            {studioTab === "sheet" && activeCharacter && (
              <SheetEditorView
                character={activeCharacter}
                allCharacters={characters}
                onChange={onUpdateCharacter}
                onSelectCharacter={(id) => onSetActiveCharacterId(id)}
                onOpenCompare={() => onChangeStudioTab("compare")}
                onDuplicate={onDuplicateCharacter}
                onDelete={onDeleteCharacter}
                onNotify={onNotify}
              />
            )}

            {studioTab === "compare" && activeCharacter && (
              <DraftEnhanceView
                character={activeCharacter}
                allCharacters={characters}
                onChange={onUpdateCharacter}
                onSelectCharacter={(id) => onSetActiveCharacterId(id)}
                onOpenSheet={() => onChangeStudioTab("sheet")}
                onNotify={onNotify}
              />
            )}
          </div>
        ) : (
          <>
            {/* Principal Cast — The Spiritual 7 */}
            <p className="mb-5 font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
              Principal Ensemble · The Seven Pillars
            </p>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {principalCast.map((char) => (
                <article key={char.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setModalCharacterId(char.id)}
                    className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-zinc-200 bg-[#F2F1EC] text-left transition-transform duration-300 ease-out group-hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
                  >
                    {char.finalImageUrl || char.draftImageUrl ? (
                      <img
                        src={(char.finalImageUrl || char.draftImageUrl)!}
                        alt={char.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <CharacterPlateArtwork
                        character={char}
                        theme="gallery"
                        compact
                      />
                    )}
                  </button>

                  <div className="mt-3.5">
                    <p className="font-mono text-[11px] text-emerald-700">
                      {formatIndex(char.index)} · {STAGE_LABELS[char.stage]}
                    </p>
                    <button
                      type="button"
                      onClick={() => setModalCharacterId(char.id)}
                      className="mt-1 block text-left font-display text-2xl font-medium text-zinc-900 transition-colors hover:text-emerald-800"
                    >
                      {char.name}
                    </button>
                    <p className="text-xs font-medium text-amber-800">
                      {char.epithet}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                      {char.logline}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1">
                      {char.palette.slice(0, 5).map((sw) => (
                        <span
                          key={sw.id}
                          title={`${sw.label} (${sw.hex})`}
                          className="h-3 w-3 rounded-xs border border-zinc-300"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => setModalCharacterId(char.id)}
                        className="text-amber-800 transition-colors hover:text-zinc-900"
                      >
                        Quick View
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectCharacter(char.id)}
                        className="inline-flex items-center gap-0.5 font-medium text-zinc-900 transition-colors hover:text-emerald-700"
                      >
                        Sheet
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Extended Cast — Power Brokers, Enforcers & Voices of the Burrows */}
            {extendedCast.length > 0 && (
              <div className="mt-16 border-t border-zinc-200 pt-10">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-xs tracking-[0.16em] text-zinc-500 uppercase">
                    Power Brokers, Enforcers & Voices of the Burrows (
                    {extendedCast.length})
                  </p>
                  <button
                    type="button"
                    onClick={onOpenRoster}
                    className="text-xs font-medium text-amber-800 hover:underline"
                  >
                    Manage All Sheets
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {extendedCast.map((char) => (
                    <div
                      key={char.id}
                      className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-emerald-500"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono text-amber-800">
                            {formatIndex(char.index)}
                          </span>
                          <span className="text-[11px] text-zinc-500">
                            {STAGE_LABELS[char.stage]}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setModalCharacterId(char.id)}
                          className="mt-2 block text-left font-display text-2xl font-medium text-zinc-900 transition-colors hover:text-emerald-700"
                        >
                          {char.name}
                        </button>
                        <p className="text-xs font-medium text-amber-800">
                          {char.epithet}
                        </p>
                        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                          {char.logline ||
                            "Open production sheet to populate full lore and silhouette notes."}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-3">
                        <div className="flex items-center gap-1">
                          {char.palette.slice(0, 5).map((sw) => (
                            <span
                              key={sw.id}
                              className="h-2.5 w-2.5 rounded-xs border border-zinc-300"
                              style={{ backgroundColor: sw.hex }}
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          <button
                            type="button"
                            onClick={() => setModalCharacterId(char.id)}
                            className="text-zinc-600 hover:text-zinc-900"
                          >
                            Dossier
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectCharacter(char.id)}
                            className="inline-flex items-center gap-0.5 font-medium text-emerald-700 hover:text-emerald-900"
                          >
                            Sheet
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Iconic Spirits of the Revolution */}
            {iconicSpirits.length > 0 && (
              <div className="mt-20 border-t border-zinc-200 pt-14">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
                    Ancestral Echoes · Inside the Chronosphere
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl">
                    Iconic Spirits of the Revolution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    When true Conduction is achieved inside Kwalanjani, history
                    refuses to stay silent—manifesting as luminous mentors carved in
                    gold and starlight.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
                  {iconicSpirits.map((spirit) => (
                    <article
                      key={spirit.id}
                      className="flex flex-col justify-between rounded-xl border border-amber-200/90 bg-gradient-to-b from-[#FAF5EA] to-white p-5"
                    >
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-amber-800 uppercase">
                          {spirit.domain}
                        </p>
                        <h4 className="mt-2 font-display text-xl font-medium text-zinc-900">
                          {spirit.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {spirit.spiritTitle}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-zinc-600">
                          {spirit.summary}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-zinc-200 pt-3 font-display text-xs italic text-stone-700">
                        “{spirit.quote}”
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* ============================================================
          SECTION 04 — PRODUCTION ROADMAP, CULTURAL MOVEMENT & JOIN
      ============================================================ */}
      <section
        id="roadmap-movement"
        className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-24"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Production Roadmap */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">
              Chapter 2 · Behind the Scenes & Roadmap
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium tracking-tight text-zinc-900 sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              From underground bible to global cultural movement.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
              Developed by creator and writer Seth Amoako-Kena with early
              community support from a City of Santa Monica microgrant, Bantu
              Ants Travel Club pairs prestige animation with wearable heritage
              design and non-extractive cultural travel.
            </p>

            {productionPhases.length > 0 && (
              <div className="mt-8 space-y-4">
                {productionPhases.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-zinc-200 bg-white p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-medium text-zinc-900">
                        {item.phase}
                      </h3>
                      <span className="font-mono text-xs text-amber-800">
                        {item.window} · {item.status}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-zinc-600">
                      {item.milestones.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-700" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Cultural Movement Ecosystem */}
            {movementPillars.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-5 border-t border-zinc-200 pt-8 sm:grid-cols-2">
                {movementPillars.map((mp) => {
                  const action =
                    mp.id === "mov-2" && onOpenShop
                      ? { label: "Browse Shop", onClick: onOpenShop }
                      : mp.id === "mov-3" && onOpenTravel
                      ? { label: "Explore Travel Club", onClick: onOpenTravel }
                      : mp.id === "mov-4" && onOpenMembership
                      ? { label: "View Membership", onClick: onOpenMembership }
                      : mp.id === "mov-1"
                      ? { label: "Open Cast Roster", onClick: onOpenRoster }
                      : null;

                  return (
                    <div
                      key={mp.id}
                      className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5"
                    >
                      <div>
                        <span className="font-mono text-xs text-amber-800">
                          {mp.number}
                        </span>
                        <h4 className="mt-1 font-display text-lg font-medium text-zinc-900">
                          {mp.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                          {mp.description}
                        </p>
                      </div>
                      {action && (
                        <button
                          type="button"
                          onClick={action.onClick}
                          className="mt-4 inline-flex items-center gap-1 self-start text-xs font-medium text-emerald-700 transition-colors hover:text-emerald-900"
                        >
                          {action.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Join the Club / Studio & Press Dispatch */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-xl border border-zinc-200 bg-white p-7 shadow-xs sm:p-8">
              <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
                Radio Kwalanjani · 88.4 Dispatch
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-zinc-900">
                Join the Travel Club
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Receive pilot screening invitations, April–May 2026 community
                event notices, visual development drops, and studio partnership
                updates.
              </p>

              {joinSubmitted ? (
                <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                    <Check className="h-4 w-4 text-emerald-700" />
                    Frequency locked — welcome to the Burrows.
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-800">
                    Registered{" "}
                    <span className="font-mono font-medium text-emerald-950">
                      {joinEmail}
                    </span>{" "}
                    under{" "}
                    <span className="font-medium text-emerald-950">
                      {joinRole}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setJoinSubmitted(false);
                      setJoinEmail("");
                    }}
                    className="mt-4 text-xs font-medium text-amber-800 underline hover:text-zinc-900"
                  >
                    Register another contact
                  </button>
                </div>
              ) : (
                <form onSubmit={handleJoinSubmit} className="mt-6 space-y-4">
                  <label className="block">
                    <span className="text-xs font-medium text-zinc-700">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={joinEmail}
                      onChange={(e) => {
                        setJoinEmail(e.target.value);
                        if (joinError) setJoinError(null);
                      }}
                      placeholder="you@studio.com"
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-zinc-700">
                      How are you tuning in?
                    </span>
                    <select
                      value={joinRole}
                      onChange={(e) => setJoinRole(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
                    >
                      <option value="Community & Screenings">
                        Community Member & Screenings
                      </option>
                      <option value="Studio / Financing Partner">
                        Studio, Network or Financing Partner
                      </option>
                      <option value="Animation / Voice Talent">
                        Animation, Music or Voice Collaborator
                      </option>
                      <option value="Press & Curatorial">
                        Press, Festival or Cultural Institution
                      </option>
                    </select>
                  </label>

                  {joinError && (
                    <p className="text-xs text-red-600">{joinError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-zinc-900 px-4 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
                  >
                    Stay in the Loop
                  </button>
                </form>
              )}

              <div className="mt-8 border-t border-zinc-200 pt-5">
                <p className="font-mono text-[11px] tracking-[0.15em] text-zinc-500 uppercase">
                  Opening Needle Drop
                </p>
                <p className="mt-1.5 text-xs text-zinc-600">
                  Fela Kuti & Roy Ayers —{" "}
                  <span className="italic text-amber-800">
                    “2000 Blacks Got to Be Free”
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          JOURNEY BRIDGE: CHAPTERS 3-5
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] border-t border-zinc-200 px-6 py-24">
        <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
          Where the story goes next
        </p>
        <h2
          className="mt-3 font-display text-3xl font-medium tracking-tight text-zinc-900 sm:text-5xl"
          style={{ textWrap: "balance" }}
        >
          From the page to the road.
        </h2>
        <div className="mt-12">
          <RouteMap />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="reveal rounded-xl border border-zinc-200 bg-white p-7">
            <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
              Chapter 3 · The Journey
            </p>
            <h3 className="mt-3 font-display text-2xl font-medium text-zinc-900">
              Go where the story was buried.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Small-group expeditions led by local historians, animators, and
              musicians, with the real history behind the story.
            </p>
            <button
              type="button"
              onClick={() => onOpenTravel?.()}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
            >
              See the routes
              <ArrowDown className="h-3.5 w-3.5 -rotate-90" />
            </button>
          </div>
          <div className="reveal rounded-xl border border-zinc-200 bg-white p-7">
            <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
              Chapter 4 · Wear the Journey
            </p>
            <h3 className="mt-3 font-display text-2xl font-medium text-zinc-900">
              Gear for the trip.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Made-to-order apparel and accessories inspired by the storyworld
              and the routes.
            </p>
            <button
              type="button"
              onClick={() => onOpenShop?.()}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium tracking-wide text-zinc-800 uppercase transition-colors hover:border-zinc-400 hover:bg-zinc-50"
            >
              Shop the gear
              <ArrowDown className="h-3.5 w-3.5 -rotate-90" />
            </button>
          </div>
          <div className="reveal rounded-xl border border-emerald-300 bg-emerald-50/60 p-7">
            <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-800 uppercase">
              Chapter 5 · Join the Crew
            </p>
            <h3 className="mt-3 font-display text-2xl font-medium text-zinc-900">
              Come along.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Membership brings travel credits, shop savings, and early access
              to the next chapter.
            </p>
            <button
              type="button"
              onClick={() => onOpenMembership?.()}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-emerald-800"
            >
              Join the crew
              <ArrowDown className="h-3.5 w-3.5 -rotate-90" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          EDITORIAL FOOTER CREDIT BLOCK
      ============================================================ */}
      <footer className="mx-auto max-w-[1360px] px-6 py-16">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
              {storyworld.billingLine}
            </p>
            <p className="mt-2 font-display text-3xl font-medium text-zinc-900">
              {storyworld.title}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {storyworld.subtitle} · {storyworld.format} ·{" "}
              {storyworld.aspectRatio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
            {onOpenShop && (
              <>
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="hover:text-zinc-900"
                >
                  Shop
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            {onOpenTravel && (
              <>
                <button
                  type="button"
                  onClick={onOpenTravel}
                  className="hover:text-zinc-900"
                >
                  Travel Club
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            {onOpenMembership && (
              <>
                <button
                  type="button"
                  onClick={onOpenMembership}
                  className="hover:text-zinc-900"
                >
                  Membership
                </button>
              </>
            )}
            {isOwnerView && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setEditorOpen(true)}
                  className="hover:text-zinc-900"
                >
                  Edit Story Bible
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenMatrix}
                  className="hover:text-zinc-900"
                >
                  Cast Studio ({characters.length})
                </button>
              </>
            )}
          </div>
        </div>
      </footer>

      {/* Hidden File Inputs for Key Art & Location Uploads */}
      <input
        ref={heroUploadRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleHeroUpload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={locationUploadRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (uploadingLocId) {
            handleLocationUpload(uploadingLocId, e.target.files?.[0]);
          }
          setUploadingLocId(null);
          e.target.value = "";
        }}
      />

      {/* ============================================================
          CHARACTER DOSSIER QUICK-VIEW MODAL (WITH PREV/NEXT & ESC)
      ============================================================ */}
      {modalCharacter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setModalCharacterId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${modalCharacter.name} character dossier`}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Visual Plate */}
            <div className="relative aspect-[3/4] w-full border-b border-zinc-200 bg-[#F2F1EC] md:col-span-5 md:aspect-auto md:border-r md:border-b-0">
              {modalCharacter.finalImageUrl || modalCharacter.draftImageUrl ? (
                <img
                  src={
                    (modalCharacter.finalImageUrl ||
                      modalCharacter.draftImageUrl)!
                  }
                  alt={modalCharacter.name}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <CharacterPlateArtwork
                  character={modalCharacter}
                  theme="gallery"
                />
              )}
            </div>

            {/* Right Dossier Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-emerald-700 uppercase">
                      {formatIndex(modalCharacter.index)} ·{" "}
                      {STAGE_LABELS[modalCharacter.stage]}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-medium text-zinc-900">
                      {modalCharacter.name}
                    </h3>
                    <p className="text-sm font-medium text-amber-800">
                      {modalCharacter.epithet} · {modalCharacter.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalCharacterId(null)}
                    aria-label="Close character modal"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-700">
                  {modalCharacter.logline}
                </p>

                {/* Vitals strip */}
                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-zinc-200 py-3.5 text-xs">
                  <div>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">
                      Age
                    </span>
                    <p className="mt-0.5 font-medium text-zinc-900">
                      {modalCharacter.vitals.age || "—"}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">
                      Height
                    </span>
                    <p className="mt-0.5 font-mono text-zinc-900 tabular-nums">
                      {modalCharacter.vitals.heightCm} cm (
                      {cmToFeetInches(modalCharacter.vitals.heightCm)})
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">
                      Origin
                    </span>
                    <p className="mt-0.5 truncate text-zinc-900">
                      {modalCharacter.vitals.origin}
                    </p>
                  </div>
                </div>

                {/* Silhouette & Signature Props */}
                <div className="mt-5 space-y-3 text-xs leading-relaxed">
                  {modalCharacter.visuals.silhouetteAnchor && (
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                        Silhouette & Wardrobe
                      </p>
                      <p className="mt-1 text-zinc-700">
                        {modalCharacter.visuals.silhouetteAnchor}
                      </p>
                    </div>
                  )}

                  {modalCharacter.visuals.signatureProps.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                        Signature Props & Gear
                      </p>
                      <p className="mt-1 text-zinc-700">
                        {modalCharacter.visuals.signatureProps.join(" · ")}
                      </p>
                    </div>
                  )}

                  {modalCharacter.voice.dialogueLines[0] && (
                    <div className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-4 py-3">
                      <p className="font-display text-sm italic text-stone-700">
                        “{modalCharacter.voice.dialogueLines[0]}”
                      </p>
                    </div>
                  )}
                </div>

                {/* Swatch Strip */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {modalCharacter.palette.map((sw) => (
                    <div
                      key={sw.id}
                      className="flex items-center gap-1.5 text-[11px] text-zinc-600"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-xs border border-zinc-300"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span>{sw.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Actions & Prev/Next */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        characters[
                          (modalCharacterIndex - 1 + characters.length) %
                            characters.length
                        ];
                      if (prev) setModalCharacterId(prev.id);
                    }}
                    aria-label="Previous character"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-900"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next =
                        characters[
                          (modalCharacterIndex + 1) % characters.length
                        ];
                      if (next) setModalCharacterId(next.id);
                    }}
                    aria-label="Next character"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-900"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="ml-1 font-mono text-xs text-zinc-500 tabular-nums">
                    {formatIndex(modalCharacterIndex + 1)} /{" "}
                    {formatIndex(characters.length)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const id = modalCharacter.id;
                      setModalCharacterId(null);
                      onOpenCompare(id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Compare Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const id = modalCharacter.id;
                      setModalCharacterId(null);
                      onSelectCharacter(id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                  >
                    Open Full Sheet
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          PILOT COLD OPEN & RADIO KWALANJANI SCRIPT TEASER MODAL
      ============================================================ */}
      {teaserOpen && pilotTeaser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setTeaserOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Pilot script teaser"
        >
          <div
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-emerald-700 uppercase">
                  {pilotTeaser.heading}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  {storyworld.title} · Episode 01: “The Magdala Cipher”
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTeaserOpen(false)}
                aria-label="Close teaser script"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-7 sm:px-9">
              <div className="rounded-lg border border-zinc-200 bg-[#F8F8F7] p-4 font-mono text-xs leading-relaxed text-zinc-700">
                <p className="text-amber-800">{pilotTeaser.settingNote}</p>
                <p className="mt-2 text-emerald-700">
                  {pilotTeaser.soundtrackCue}
                </p>
              </div>

              <div className="space-y-6">
                {pilotTeaser.beats.map((beat, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-amber-800">
                      {beat.speaker}
                    </p>
                    {beat.direction && (
                      <p className="text-xs italic text-zinc-500">
                        ({beat.direction})
                      </p>
                    )}
                    <p className="font-display text-base leading-relaxed text-zinc-900 sm:text-lg">
                      “{beat.text}”
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-6 py-4">
              <span className="font-mono text-[11px] text-zinc-500">
                CUT TO MAIN TITLE: BANTU ANTS TRAVEL CLUB
              </span>
              <button
                type="button"
                onClick={() => {
                  setTeaserOpen(false);
                  scrollToSection("cast-ensemble");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Meet the Crew
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          ARCHIVAL LOOKBOOK LIGHTBOX
      ============================================================ */}
      {activeSlide && lookbookIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F8F8F7]/96 p-6 text-zinc-900 backdrop-blur-md"
          onClick={() => setLookbookIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Storyworld lookbook gallery"
        >
          <div
            className="mx-auto flex w-full max-w-[1360px] items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
              <span className="font-semibold text-emerald-700">
                {activeSlide.label}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {formatIndex(lookbookIndex + 1)} /{" "}
                {formatIndex(lookbookSlides.length)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLookbookIndex(null)}
              aria-label="Close lookbook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center gap-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLookbookIndex(
                  (lookbookIndex - 1 + lookbookSlides.length) %
                    lookbookSlides.length
                )
              }
              aria-label="Previous plate"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-xs hover:bg-zinc-100 hover:text-zinc-900"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex max-h-[68vh] w-full items-center justify-center">
              {activeSlide.imageUrl ? (
                <img
                  src={activeSlide.imageUrl}
                  alt={activeSlide.title}
                  className="max-h-[68vh] w-auto max-w-full rounded-xl border border-zinc-200 bg-white object-contain shadow-lg"
                />
              ) : activeSlide.kind === "hero" ? (
                <div className="aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-xl border border-zinc-200 shadow-lg">
                  <HeroKeyArtBackdrop />
                </div>
              ) : activeSlide.kind === "location" && activeSlide.location ? (
                <div className="aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-xl border border-zinc-200 shadow-lg">
                  <LocationPlateArtwork location={activeSlide.location} />
                </div>
              ) : activeSlide.character ? (
                <div className="aspect-[3/4] h-[64vh] overflow-hidden rounded-xl border border-zinc-200 bg-[#F2F1EC] shadow-lg">
                  <CharacterPlateArtwork
                    character={activeSlide.character}
                    theme="gallery"
                  />
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() =>
                setLookbookIndex((lookbookIndex + 1) % lookbookSlides.length)
              }
              aria-label="Next plate"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-xs hover:bg-zinc-100 hover:text-zinc-900"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            className="mx-auto w-full max-w-3xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl font-medium text-zinc-900">
              {activeSlide.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-amber-800">
              {activeSlide.subtitle}
            </p>
            <p className="mt-2 text-sm text-zinc-600">{activeSlide.caption}</p>
          </div>
        </div>
      )}

      {/* ============================================================
          STORY BIBLE EDITOR SLIDE-OVER DRAWER
      ============================================================ */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-zinc-950/45 backdrop-blur-xs"
          onClick={() => setEditorOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Edit Story Bible"
        >
          <div
            className="flex h-full w-full max-w-xl flex-col border-l border-zinc-200 bg-white text-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
                  Story Bible Studio
                </p>
                <h2 className="font-display text-xl font-medium text-zinc-900">
                  Edit Series & Storyworld
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close Story Bible editor"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
              {/* Key Art & Title */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs tracking-[0.14em] text-zinc-500 uppercase">
                    Key Art & Title Block
                  </h3>
                  {isOwnerView && (<button
                    type="button"
                    onClick={() => heroUploadRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {storyworld.heroImageUrl ? "Replace Key Art" : "Upload Key Art"}
                  </button>)}
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-600">
                    Series Title
                  </span>
                  <input
                    type="text"
                    value={storyworld.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-display text-base text-zinc-900 focus:border-emerald-700 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-600">
                    Subtitle
                  </span>
                  <input
                    type="text"
                    value={storyworld.subtitle || ""}
                    onChange={(e) => updateField("subtitle", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-600">
                    Tagline
                  </span>
                  <input
                    type="text"
                    value={storyworld.tagline}
                    onChange={(e) => updateField("tagline", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-600">
                    Billing Line
                  </span>
                  <input
                    type="text"
                    value={storyworld.billingLine}
                    onChange={(e) => updateField("billingLine", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs text-zinc-900 focus:border-emerald-700 focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-zinc-600">
                      Format
                    </span>
                    <input
                      type="text"
                      value={storyworld.format}
                      onChange={(e) => updateField("format", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-zinc-600">
                      Setting Era
                    </span>
                    <input
                      type="text"
                      value={storyworld.settingName}
                      onChange={(e) =>
                        updateField("settingName", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-zinc-600">
                      Genre
                    </span>
                    <input
                      type="text"
                      value={storyworld.genre}
                      onChange={(e) => updateField("genre", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-zinc-600">
                      Season Run
                    </span>
                    <input
                      type="text"
                      value={storyworld.runtimeEstimate}
                      onChange={(e) =>
                        updateField("runtimeEstimate", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs text-zinc-900 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-600">
                    Logline
                  </span>
                  <textarea
                    rows={3}
                    value={storyworld.logline}
                    onChange={(e) => updateField("logline", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm leading-relaxed text-zinc-900 focus:border-emerald-700 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-600">
                    Full Synopsis
                  </span>
                  <textarea
                    rows={5}
                    value={storyworld.synopsis}
                    onChange={(e) => updateField("synopsis", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm leading-relaxed text-zinc-900 focus:border-emerald-700 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-600">
                    Creator’s Note
                  </span>
                  <textarea
                    rows={3}
                    value={storyworld.directorStatement}
                    onChange={(e) =>
                      updateField("directorStatement", e.target.value)
                    }
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm leading-relaxed text-zinc-900 focus:border-emerald-700 focus:outline-none"
                  />
                </label>
              </div>

              {/* Three-Act Spine Editor */}
              <div className="space-y-4 border-t border-zinc-200 pt-6">
                <h3 className="font-mono text-xs tracking-[0.14em] text-zinc-500 uppercase">
                  Three-Act Narrative Spine
                </h3>
                {storyworld.acts.map((act) => (
                  <div
                    key={act.id}
                    className="space-y-2.5 rounded-lg border border-zinc-200 bg-[#F8F8F7] p-4"
                  >
                    <p className="font-mono text-[11px] font-medium text-emerald-700">
                      {act.numeral}
                    </p>
                    <input
                      type="text"
                      value={act.title}
                      onChange={(e) =>
                        updateAct(act.id, { title: e.target.value })
                      }
                      className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 focus:border-emerald-700 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={act.setting}
                      onChange={(e) =>
                        updateAct(act.id, { setting: e.target.value })
                      }
                      className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 focus:border-emerald-700 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={act.summary}
                      onChange={(e) =>
                        updateAct(act.id, { summary: e.target.value })
                      }
                      className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs leading-relaxed text-zinc-700 focus:border-emerald-700 focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={act.stakes}
                      onChange={(e) =>
                        updateAct(act.id, { stakes: e.target.value })
                      }
                      className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs leading-relaxed text-stone-700 focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              {/* Locations Editor */}
              <div className="space-y-4 border-t border-zinc-200 pt-6">
                <h3 className="font-mono text-xs tracking-[0.14em] text-zinc-500 uppercase">
                  Storyworld Atlas Locations
                </h3>
                {storyworld.locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="space-y-2.5 rounded-lg border border-zinc-200 bg-[#F8F8F7] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={loc.name}
                        onChange={(e) =>
                          updateLocation(loc.id, { name: e.target.value })
                        }
                        className="flex-1 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 focus:border-emerald-700 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setUploadingLocId(loc.id);
                          locationUploadRef.current?.click();
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                      >
                        <Upload className="h-3 w-3" />
                        Plate
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={loc.description}
                      onChange={(e) =>
                        updateLocation(loc.id, { description: e.target.value })
                      }
                      className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs leading-relaxed text-zinc-700 focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              {/* World Pillars Editor */}
              <div className="space-y-4 border-t border-zinc-200 pt-6">
                <h3 className="font-mono text-xs tracking-[0.14em] text-zinc-500 uppercase">
                  World Lore Pillars
                </h3>
                {storyworld.pillars.map((p) => (
                  <div
                    key={p.id}
                    className="space-y-2 rounded-lg border border-zinc-200 bg-[#F8F8F7] p-4"
                  >
                    <input
                      type="text"
                      value={p.title}
                      onChange={(e) =>
                        updatePillar(p.id, { title: e.target.value })
                      }
                      className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 focus:border-emerald-700 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={p.body}
                      onChange={(e) =>
                        updatePillar(p.id, { body: e.target.value })
                      }
                      className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs leading-relaxed text-zinc-700 focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 px-6 py-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset to Canon Bible
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-red-700">Reset story bible?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetStoryworld();
                      setConfirmReset(false);
                      onNotify("Restored canonical Bantu Ants Travel Club bible.");
                    }}
                    className="font-semibold text-red-700 underline"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="text-zinc-500 hover:text-zinc-800"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
