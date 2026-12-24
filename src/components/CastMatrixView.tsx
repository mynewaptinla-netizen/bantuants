import React, { useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Plus, Upload } from "lucide-react";
import { CharacterSheet, STAGE_LABELS } from "../types/character";
import {
  cmToFeetInches,
  compressImageFile,
  formatIndex,
} from "../utils/storage";

interface CastMatrixViewProps {
  characters: CharacterSheet[];
  onSelectCharacter: (id: string) => void;
  onUpdateCharacter?: (updated: CharacterSheet) => void;
  onNotify?: (message: string) => void;
}

const CORE_FIVE_ORDER = ["zulu", "kamau", "fina", "bytez", "zaida"] as const;
const MATRIX_SELECTION_KEY = "batc_cast_matrix_selection_v1";

function getShortDisplayName(name: string): string {
  const cleaned = name.trim();
  if (/^princess\s+/i.test(cleaned)) return cleaned.replace(/^princess\s+/i, "");
  if (/^priest\s+/i.test(cleaned)) return cleaned.replace(/^priest\s+/i, "");
  return cleaned.split(" ")[0] || cleaned;
}

function getCoreFiveIds(characters: CharacterSheet[]): string[] {
  const matched: string[] = [];
  for (const key of CORE_FIVE_ORDER) {
    const found = characters.find(
      (c) =>
        c.name.toLowerCase().includes(key) && !matched.includes(c.id)
    );
    if (found) matched.push(found.id);
  }
  return matched.length > 0 ? matched : characters.slice(0, 5).map((c) => c.id);
}

function getCharacterInitials(name: string): string {
  const shortName = getShortDisplayName(name);
  return shortName.slice(0, 2).toUpperCase();
}

export const CastMatrixView: React.FC<CastMatrixViewProps> = ({
  characters,
  onSelectCharacter,
  onUpdateCharacter,
  onNotify,
}) => {
  const coreFiveIds = useMemo(() => getCoreFiveIds(characters), [characters]);

  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(MATRIX_SELECTION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid = parsed.filter((id: string) =>
            characters.some((c) => c.id === id)
          );
          if (valid.length > 0) return valid;
        }
      }
    } catch {
      // Fallback to core 5
    }
    return coreFiveIds;
  });

  const [activePairKey, setActivePairKey] = useState<string | null>(null);
  const [uploadTargetId, setUploadTargetId] = useState<string | null>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const persistSelection = (next: string[]) => {
    setSelectedIds(next);
    try {
      localStorage.setItem(MATRIX_SELECTION_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  // Preserve selection order so Zulu, Kamau, Fina, Bytez, Zaida appear cleanly
  const activeCharacters = useMemo(() => {
    const map = new Map(characters.map((c) => [c.id, c]));
    const ordered = selectedIds
      .map((id) => map.get(id))
      .filter((c): c is CharacterSheet => Boolean(c));
    return ordered.length > 0 ? ordered : characters;
  }, [characters, selectedIds]);

  const isCoreFivePreset =
    activeCharacters.length === coreFiveIds.length &&
    coreFiveIds.every((id) => selectedIds.includes(id));
  const isAllPreset = activeCharacters.length === characters.length;

  const toggleCharacterInMatrix = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 1) return;
      persistSelection(selectedIds.filter((item) => item !== id));
    } else {
      persistSelection([...selectedIds, id]);
    }
  };

  const handleQuickPortraitUpload = async (
    charId: string,
    file: File | undefined
  ) => {
    if (!file || !onUpdateCharacter) return;
    const target = characters.find((c) => c.id === charId);
    if (!target) return;
    try {
      const { dataUrl } = await compressImageFile(file);
      onUpdateCharacter({
        ...target,
        finalImageUrl: dataUrl,
        updatedAt: new Date().toISOString(),
      });
      onNotify?.(`Attached portrait to ${target.name} in the Cast Matrix.`);
    } catch (err) {
      onNotify?.(
        err instanceof Error ? err.message : "Could not process portrait image."
      );
    }
  };

  // Resolve relationship symmetrically so every crew connection shows cleanly
  const getPairDynamic = (a: CharacterSheet, b: CharacterSheet) => {
    const direct = a.relationships.find((r) => r.targetId === b.id);
    if (direct) return direct;
    const reverse = b.relationships.find((r) => r.targetId === a.id);
    if (reverse) return reverse;
    return null;
  };

  const maxHeight = Math.max(
    205,
    ...activeCharacters.map((c) => (c.vitals.heightCm || 170) + 6)
  );
  const minHeight = 130;
  const ticks = [200, 185, 170, 155, 140];

  const activePairDetails = useMemo(() => {
    if (!activePairKey) return null;
    const [aId, bId] = activePairKey.split("::");
    const a = activeCharacters.find((c) => c.id === aId);
    const b = activeCharacters.find((c) => c.id === bId);
    if (!a || !b) return null;
    const dynamic = getPairDynamic(a, b);
    return { a, b, dynamic };
  }, [activePairKey, activeCharacters]);

  return (
    <div className="mx-auto max-w-[1360px] px-6 py-10">
      {/* Header & Preset Switcher */}
      <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-zinc-500">
            Bantu Ants Travel Club · Ensemble Contrast & Dynamics
          </p>
          <h1
            className="mt-2 font-display text-4xl font-medium tracking-tight text-zinc-900"
            style={{ textWrap: "balance" }}
          >
            Cast Lineup & Palette Matrix
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Comparing{" "}
            <span className="font-medium text-zinc-900">
              {activeCharacters.map((c) => getShortDisplayName(c.name)).join(", ")}
            </span>{" "}
            side by side across height proportions, color palettes, silhouettes,
            and character dynamics.
          </p>
        </div>

        {/* Preset Segmented Control */}
        <div className="inline-flex self-start rounded-lg bg-zinc-200/70 p-1 lg:self-auto">
          <button
            type="button"
            onClick={() => persistSelection(coreFiveIds)}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isCoreFivePreset
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            Core Cast So Far ({coreFiveIds.length})
          </button>
          <button
            type="button"
            onClick={() => persistSelection(characters.map((c) => c.id))}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isAllPreset
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            Full Ensemble ({characters.length})
          </button>
        </div>
      </div>

      {/* Interactive Cast Selector Strip (Toggle any character into/out of the Matrix) */}
      <section className="mb-8 rounded-xl border border-zinc-200 bg-white px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-zinc-700">
            Characters in Active Matrix{" "}
            <span className="font-mono text-zinc-400">
              ({activeCharacters.length}/{characters.length})
            </span>
          </p>
          <p className="text-xs text-zinc-500">
            Click any character below to add or remove them from the lineup.
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {characters.map((char) => {
            const included = selectedIds.includes(char.id);
            const primaryHex = char.palette[0]?.hex || "#3F4B59";
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => toggleCharacterInMatrix(char.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  included
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-[#F8F8F7] text-zinc-600 hover:border-zinc-300 hover:bg-white hover:text-zinc-900"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-xs border border-black/15"
                  style={{ backgroundColor: primaryHex }}
                />
                <span>{getShortDisplayName(char.name)}</span>
                {included ? (
                  <Check className="h-3 w-3 text-[#38E39F]" />
                ) : (
                  <Plus className="h-3 w-3 text-zinc-400" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Studio Proportional Height Lineup Chart */}
      <section className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-6">
          <div>
            <h2 className="font-display text-xl font-medium text-zinc-900">
              Proportional Height Lineup
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500">
              Click a character column to open their sheet, or attach portrait
              art directly to any slot.
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            Scale: {minHeight} cm – {maxHeight} cm
          </span>
        </div>

        <div className="overflow-x-auto pb-2">
          <div
            className="relative pt-4"
            style={{
              minWidth: `${Math.max(560, activeCharacters.length * 118)}px`,
            }}
          >
            {/* Horizontal Guide Lines */}
            <div className="relative h-72 border-b border-zinc-300">
              {ticks.map((tick) => {
                const bottomPct =
                  ((tick - minHeight) / (maxHeight - minHeight)) * 100;
                if (bottomPct < 0 || bottomPct > 100) return null;
                return (
                  <div
                    key={tick}
                    className="pointer-events-none absolute inset-x-0 flex items-center"
                    style={{ bottom: `${bottomPct}%` }}
                  >
                    <span className="w-14 pr-2 text-right font-mono text-[11px] text-zinc-400 tabular-nums">
                      {tick}cm
                    </span>
                    <div className="h-px flex-1 bg-zinc-200/80" />
                  </div>
                );
              })}

              {/* Character Bars */}
              <div className="absolute inset-y-0 right-0 left-16 flex items-end justify-around gap-3 px-2">
                {activeCharacters.map((char) => {
                  const cm = Math.max(
                    minHeight + 8,
                    Math.min(maxHeight, char.vitals.heightCm || 170)
                  );
                  const heightPct =
                    ((cm - minHeight) / (maxHeight - minHeight)) * 100;
                  const primaryHex = char.palette[0]?.hex || "#A84A2D";
                  const secondaryHex = char.palette[1]?.hex || "#2E435A";
                  const accentHex = char.palette[2]?.hex || "#38E39F";
                  const portraitSrc = char.finalImageUrl || char.draftImageUrl;

                  return (
                    <div
                      key={char.id}
                      className="group relative flex h-full flex-1 flex-col items-center justify-end"
                    >
                      <span className="mb-1.5 font-mono text-[11px] font-medium text-zinc-600 tabular-nums transition-colors group-hover:text-[#1D4ED8]">
                        {char.vitals.heightCm} cm ·{" "}
                        {cmToFeetInches(char.vitals.heightCm)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectCharacter(char.id)}
                        className="relative flex w-full max-w-[96px] flex-col items-center justify-between overflow-hidden rounded-t-lg border border-zinc-200 bg-[#141418] text-left shadow-xs transition-transform duration-150 group-hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                        style={{ height: `${Math.max(20, heightPct)}%` }}
                        title={`${char.name} (${char.epithet}) — ${char.vitals.heightCm} cm (${cmToFeetInches(char.vitals.heightCm)})`}
                      >
                        {portraitSrc ? (
                          <img
                            src={portraitSrc}
                            alt={char.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div
                            className="flex h-full w-full flex-col justify-between p-2 text-white"
                            style={{
                              backgroundImage: `radial-gradient(circle at 80% 18%, ${primaryHex}55 0%, transparent 62%), radial-gradient(circle at 20% 85%, ${accentHex}38 0%, transparent 58%), linear-gradient(180deg, ${secondaryHex}AA 0%, #111115 100%)`,
                              borderTop: `3px solid ${accentHex}`,
                            }}
                          >
                            <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
                              <span>{formatIndex(char.index)}</span>
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: accentHex }}
                              />
                            </div>

                            <div className="my-auto flex flex-col items-center justify-center">
                              <div
                                className="flex h-10 w-10 items-center justify-center rounded-full border text-sm font-display font-medium text-white"
                                style={{
                                  borderColor: `${accentHex}99`,
                                  backgroundColor: `${primaryHex}66`,
                                }}
                              >
                                {getCharacterInitials(char.name)}
                              </div>
                            </div>

                            <div className="flex items-center gap-0.5">
                              {char.palette.slice(0, 5).map((sw) => (
                                <span
                                  key={sw.id}
                                  className="h-1.5 flex-1 rounded-[1px]"
                                  style={{ backgroundColor: sw.hex }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* X-Axis Labels + Quick Upload */}
            <div className="mt-3 flex justify-around gap-3 pr-2 pl-16">
              {activeCharacters.map((char) => (
                <div
                  key={char.id}
                  className="flex flex-1 flex-col items-center text-center"
                >
                  <button
                    type="button"
                    onClick={() => onSelectCharacter(char.id)}
                    className="truncate text-sm font-semibold text-zinc-900 hover:text-[#1D4ED8]"
                  >
                    {getShortDisplayName(char.name)}
                  </button>
                  <span className="truncate text-[11px] text-zinc-500">
                    {char.epithet}
                  </span>
                  {onUpdateCharacter && (
                    <button
                      type="button"
                      onClick={() => {
                        setUploadTargetId(char.id);
                        uploadInputRef.current?.click();
                      }}
                      className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 transition-colors hover:text-[#1D4ED8]"
                    >
                      <Upload className="h-3 w-3" />
                      {char.finalImageUrl ? "Replace Art" : "Add Art"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Cast Dynamics Matrix (N x N) */}
      <section className="mt-10 overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-medium text-zinc-900">
              Cross-Cast Relationship Matrix
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500">
              Click any intersection to read the dynamic between two characters.
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-500">
            {activeCharacters.length} × {activeCharacters.length} Grid
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#F8F8F7] text-zinc-500">
                <th className="w-36 px-4 py-3 font-mono font-medium">Cast</th>
                {activeCharacters.map((col) => (
                  <th
                    key={col.id}
                    className="min-w-[140px] border-l border-zinc-200 px-3 py-3 font-medium text-zinc-900"
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-xs"
                        style={{
                          backgroundColor: col.palette[0]?.hex || "#3F4B59",
                        }}
                      />
                      <span>{getShortDisplayName(col.name)}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {activeCharacters.map((row) => (
                <tr key={row.id}>
                  <th className="bg-[#F8F8F7]/70 px-4 py-3 font-medium text-zinc-900">
                    <button
                      type="button"
                      onClick={() => onSelectCharacter(row.id)}
                      className="text-left hover:text-[#1D4ED8]"
                    >
                      <span className="block">{getShortDisplayName(row.name)}</span>
                      <span className="block font-normal text-[11px] text-zinc-500">
                        {row.epithet}
                      </span>
                    </button>
                  </th>
                  {activeCharacters.map((col) => {
                    if (row.id === col.id) {
                      return (
                        <td
                          key={col.id}
                          className="border-l border-zinc-200 bg-zinc-100/70 px-3 py-3 font-mono text-[11px] text-zinc-400"
                        >
                          {formatIndex(row.index)} · Self
                        </td>
                      );
                    }
                    const rel = getPairDynamic(row, col);
                    const pairKey = `${row.id}::${col.id}`;
                    const isSelected = activePairKey === pairKey;
                    return (
                      <td
                        key={col.id}
                        className="border-l border-zinc-200 p-0 align-top"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActivePairKey(isSelected ? null : pairKey)
                          }
                          className={`flex h-full w-full flex-col gap-1 px-3 py-3 text-left transition-colors ${
                            isSelected
                              ? "bg-[#1D4ED8]/10"
                              : "hover:bg-zinc-50"
                          }`}
                        >
                          {rel ? (
                            <>
                              <span className="font-semibold text-zinc-900">
                                {rel.relationshipType}
                              </span>
                              <span className="line-clamp-2 text-[11px] leading-snug text-zinc-500">
                                {rel.note}
                              </span>
                            </>
                          ) : (
                            <span className="text-[11px] text-zinc-400">
                              Unmapped
                            </span>
                          )}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Pair Inspector Bar */}
        {activePairDetails && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 bg-[#F8F8F7] px-6 py-4">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] text-[#1D4ED8] uppercase">
                {activePairDetails.a.name} ↔ {activePairDetails.b.name}
                {activePairDetails.dynamic
                  ? ` · ${activePairDetails.dynamic.relationshipType}`
                  : ""}
              </p>
              <p className="mt-1 text-sm text-zinc-800">
                {activePairDetails.dynamic?.note ||
                  "No direct dynamic written yet. Open either character sheet to map their relationship."}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-medium">
              <button
                type="button"
                onClick={() => onSelectCharacter(activePairDetails.a.id)}
                className="text-zinc-700 hover:text-[#1D4ED8]"
              >
                Open {getShortDisplayName(activePairDetails.a.name)}
              </button>
              <span className="text-zinc-300">·</span>
              <button
                type="button"
                onClick={() => onSelectCharacter(activePairDetails.b.id)}
                className="text-zinc-700 hover:text-[#1D4ED8]"
              >
                Open {getShortDisplayName(activePairDetails.b.name)}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Complete Cast Comparison Table */}
      <section className="mt-10 overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 px-6 py-4">
          <h2 className="font-display text-xl font-medium text-zinc-900">
            Silhouette, Palette & Psychology Audit
          </h2>
          <span className="font-mono text-xs text-zinc-500">
            Showing {activeCharacters.length} of {characters.length} cast sheets
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#F8F8F7] text-xs font-medium text-zinc-500">
                <th className="py-3 pr-3 pl-6 font-mono">No.</th>
                <th className="px-3 py-3">Character</th>
                <th className="px-3 py-3">Role</th>
                <th className="px-3 py-3 font-mono">Height</th>
                <th className="px-3 py-3">Stage</th>
                <th className="px-3 py-3">Palette</th>
                <th className="px-3 py-3">Silhouette Anchor</th>
                <th className="px-3 py-3">Core Flaw</th>
                <th className="py-3 pr-6 pl-3 text-right">Sheet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {activeCharacters.map((char) => (
                <tr
                  key={char.id}
                  onClick={() => onSelectCharacter(char.id)}
                  className="cursor-pointer transition-colors hover:bg-zinc-50"
                >
                  <td className="py-3.5 pr-3 pl-6 font-mono text-xs text-zinc-500">
                    {formatIndex(char.index)}
                  </td>
                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <p className="font-medium text-zinc-900">{char.name}</p>
                    <p className="text-xs text-zinc-500">{char.epithet}</p>
                  </td>
                  <td className="max-w-[180px] px-3 py-3.5 text-xs text-zinc-600">
                    {char.role || "—"}
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs text-zinc-700 whitespace-nowrap tabular-nums">
                    {char.vitals.heightCm} cm (
                    {cmToFeetInches(char.vitals.heightCm)})
                  </td>
                  <td className="px-3 py-3.5 text-xs whitespace-nowrap">
                    <span
                      className={
                        char.stage === "enhanced" || char.stage === "locked"
                          ? "font-medium text-[#1D4ED8]"
                          : "text-zinc-600"
                      }
                    >
                      {STAGE_LABELS[char.stage]}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-1">
                      {char.palette.slice(0, 5).map((sw) => (
                        <span
                          key={sw.id}
                          title={`${sw.label}: ${sw.hex}`}
                          className="h-4 w-4 rounded-xs border border-black/10"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="max-w-[230px] px-3 py-3.5 text-xs leading-relaxed text-zinc-600">
                    <span className="line-clamp-2">
                      {char.visuals.silhouetteAnchor || "Not defined yet"}
                    </span>
                  </td>
                  <td className="max-w-[220px] px-3 py-3.5 text-xs leading-relaxed text-zinc-600">
                    <span className="line-clamp-2">
                      {char.psychology.deepFlaw || "Not defined yet"}
                    </span>
                  </td>
                  <td className="py-3.5 pr-6 pl-3 text-right whitespace-nowrap">
                    <span className="inline-flex items-center gap-0.5 text-xs font-medium text-zinc-900">
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (uploadTargetId) {
            handleQuickPortraitUpload(uploadTargetId, e.target.files?.[0]);
          }
          setUploadTargetId(null);
          e.target.value = "";
        }}
      />
    </div>
  );
};
