import React, { useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  CharacterSheet,
  DraftStage,
  STAGE_LABELS,
} from "../types/character";
import { formatIndex, triggerFileDownload } from "../utils/storage";
import { PortraitFrame } from "./PortraitFrame";

interface RosterViewProps {
  characters: CharacterSheet[];
  onSelectCharacter: (id: string) => void;
  onOpenCompare: (id: string) => void;
  onAddCharacter: () => void;
  onImportRoster: (imported: CharacterSheet[]) => void;
  onResetStarter: () => void;
}

const STAGE_FILTERS: Array<{ id: "all" | DraftStage; label: string }> = [
  { id: "all", label: "All Cast" },
  { id: "rough", label: "Rough Draft" },
  { id: "revision", label: "In Revision" },
  { id: "enhanced", label: "Enhanced" },
  { id: "locked", label: "Locked" },
];

export const RosterView: React.FC<RosterViewProps> = ({
  characters,
  onSelectCharacter,
  onOpenCompare,
  onAddCharacter,
  onImportRoster,
  onResetStarter,
}) => {
  const [stageFilter, setStageFilter] = useState<"all" | DraftStage>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  const counts = useMemo(() => {
    const rough = characters.filter((c) => c.stage === "rough").length;
    const revision = characters.filter((c) => c.stage === "revision").length;
    const enhanced = characters.filter(
      (c) => c.stage === "enhanced" || c.stage === "locked"
    ).length;
    const illustrated = characters.filter(
      (c) => Boolean(c.finalImageUrl || c.draftImageUrl)
    ).length;
    return { rough, revision, enhanced, illustrated, total: characters.length };
  }, [characters]);

  const filtered = useMemo(() => {
    return characters.filter((c) => {
      if (stageFilter !== "all" && c.stage !== stageFilter) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.epithet.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.logline.toLowerCase().includes(q)
      );
    });
  }, [characters, stageFilter, searchQuery]);

  const handleExportJson = () => {
    const payload = JSON.stringify(characters, null, 2);
    triggerFileDownload(
      payload,
      `folio-character-roster-${characters.length}.json`,
      "application/json"
    );
  };

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    setImportError(null);
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed) || parsed.length === 0 || !parsed[0].id) {
          setImportError("Selected file is not a valid Folio character roster.");
          return;
        }
        onImportRoster(parsed as CharacterSheet[]);
      } catch {
        setImportError("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const targetGoal = Math.max(10, counts.total);
  const completionPct = Math.min(
    100,
    Math.round((counts.enhanced / targetGoal) * 100)
  );

  return (
    <div className="mx-auto max-w-[1360px] px-6 py-10">
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-zinc-500">
            Bantu Ants Travel Club · Series Cast Bible
          </p>
          <h1
            className="mt-2 font-display text-4xl font-medium tracking-tight text-zinc-900 sm:text-5xl"
            style={{ textWrap: "balance" }}
          >
            The Kwanzite Chronicles — Cast Roster & Production Sheets.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
            Explore all {characters.length} canonical characters across the
            Burrows and the Surface Heights. Upload concept sketches, refine
            silhouettes and palettes, or compare rough passes side-by-side.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
          >
            <Upload className="h-3.5 w-3.5" />
            Import JSON
          </button>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Canon Cast
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs">
              <span className="text-red-800">Restore BATC cast?</span>
              <button
                type="button"
                onClick={() => {
                  onResetStarter();
                  setConfirmReset(false);
                }}
                className="font-semibold text-red-700 underline"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-zinc-600 hover:text-zinc-900"
              >
                Cancel
              </button>
            </div>
          )}
          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              handleImportFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {importError && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {importError}
        </div>
      )}

      {/* Full-Width Metrics Row */}
      <div className="grid grid-cols-2 gap-6 border-y border-zinc-200 py-5 sm:grid-cols-4">
        <div>
          <p className="text-xs text-zinc-500">Cast Roster</p>
          <p className="mt-1 font-mono text-2xl font-medium text-zinc-900 tabular-nums">
            {counts.total}
            <span className="ml-1 text-sm font-normal text-zinc-400">
              characters
            </span>
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Enhanced & Locked</p>
          <div className="mt-1 flex items-baseline gap-2">
            <p className="font-mono text-2xl font-medium text-zinc-900 tabular-nums">
              {counts.enhanced} / {targetGoal}
            </p>
            <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
              {completionPct}%
            </span>
          </div>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Drafts Waiting</p>
          <p className="mt-1 font-mono text-2xl font-medium text-zinc-900 tabular-nums">
            {counts.rough + counts.revision}
            <span className="ml-1.5 text-xs font-sans font-normal text-zinc-500">
              ({counts.rough} rough · {counts.revision} revising)
            </span>
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Visual Plates Attached</p>
          <p className="mt-1 font-mono text-2xl font-medium text-zinc-900 tabular-nums">
            {counts.illustrated} / {counts.total}
          </p>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-zinc-200/60 p-1">
          {STAGE_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStageFilter(tab.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                stageFilter === tab.id
                  ? "bg-white text-zinc-900 shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name, role, or premise..."
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>
      </div>

      {/* 3-Column Editorial Character Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
          <p className="font-display text-xl text-zinc-900">
            No characters match this filter
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Clear your search or create a new character sheet to continue building your roster.
          </p>
          <button
            type="button"
            onClick={() => {
              setStageFilter("all");
              setSearchQuery("");
            }}
            className="mt-4 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
          >
            Show All Characters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((char) => (
            <article
              key={char.id}
              className="group flex flex-col border-b border-zinc-200 pb-6 transition-colors"
            >
              <div
                onClick={() => onSelectCharacter(char.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectCharacter(char.id);
                  }
                }}
                className="cursor-pointer transition-transform duration-200 ease-out group-hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
              >
                <PortraitFrame character={char} compact />
              </div>

              {/* Clean Unboxed Metadata Line */}
              <div className="mt-4 flex items-center justify-between gap-2 text-xs text-zinc-500">
                <div className="flex items-center gap-2 truncate">
                  <span className="font-mono font-medium text-zinc-900">
                    {formatIndex(char.index)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{char.role || "Unassigned"}</span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={
                      char.stage === "enhanced" || char.stage === "locked"
                        ? "font-medium text-[#1D4ED8]"
                        : "text-zinc-500"
                    }
                  >
                    {STAGE_LABELS[char.stage]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-zinc-400">
                    v{char.revisionCount}
                  </span>
                </div>
              </div>

              {/* Title & Epithet */}
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectCharacter(char.id)}
                  className="text-left font-display text-2xl font-medium tracking-tight text-zinc-900 transition-colors hover:text-[#1D4ED8]"
                >
                  {char.name}
                </button>
              </div>
              <p className="text-xs font-medium text-zinc-500">
                {char.epithet}
              </p>

              {/* Logline */}
              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                {char.logline ||
                  "Blank draft slot ready for rough notes, silhouette study, and voice pass."}
              </p>

              {/* Inline Palette Bar & Direct Actions */}
              <div className="mt-4 flex items-center justify-between gap-4 pt-2">
                <div
                  className="flex items-center gap-1"
                  aria-label={`${char.name} color palette`}
                >
                  {char.palette.slice(0, 5).map((sw) => (
                    <span
                      key={sw.id}
                      title={`${sw.label} (${sw.hex})`}
                      className="h-3.5 w-3.5 rounded-xs border border-black/10"
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => onOpenCompare(char.id)}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-zinc-600 transition-colors hover:text-[#1D4ED8]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Enhance Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCharacter(char.id)}
                    className="inline-flex items-center gap-0.5 whitespace-nowrap text-zinc-900 transition-colors hover:text-[#1D4ED8]"
                  >
                    Open Sheet
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Add New Character Card */}
          <button
            type="button"
            onClick={onAddCharacter}
            className="flex aspect-[3/4] flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white/70 p-6 text-center transition-colors hover:border-[#1D4ED8] hover:bg-white"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700">
              <Plus className="h-5 w-5" />
            </div>
            <p className="mt-4 font-display text-xl font-medium text-zinc-900">
              Add Character {formatIndex(characters.length + 1)}
            </p>
            <p className="mt-1 max-w-[200px] text-xs leading-relaxed text-zinc-500">
              Expand the Dual Kingdom roster with a fresh character draft sheet.
            </p>
          </button>
        </div>
      )}
    </div>
  );
};
