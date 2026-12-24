import React, { useState } from "react";
import {
  ArrowUpRight,
  BookmarkPlus,
  Copy,
  FileText,
  History,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  CharacterRelation,
  CharacterSheet,
  ColorSwatch,
  DraftStage,
  RevisionSnapshot,
  STAGE_LABELS,
} from "../types/character";
import {
  cmToFeetInches,
  exportCharacterMarkdown,
  formatIndex,
  triggerFileDownload,
} from "../utils/storage";
import { PortraitFrame } from "./PortraitFrame";

interface SheetEditorViewProps {
  character: CharacterSheet;
  allCharacters: CharacterSheet[];
  onChange: (updated: CharacterSheet) => void;
  onSelectCharacter: (id: string) => void;
  onOpenCompare: () => void;
  onDuplicate: (char: CharacterSheet) => void;
  onDelete: (id: string) => void;
  onNotify: (message: string) => void;
}

const STAGES: DraftStage[] = ["rough", "revision", "enhanced", "locked"];

export const SheetEditorView: React.FC<SheetEditorViewProps> = ({
  character,
  allCharacters,
  onChange,
  onSelectCharacter,
  onOpenCompare,
  onDuplicate,
  onDelete,
  onNotify,
}) => {
  const [newProp, setNewProp] = useState("");
  const [newDialogue, setNewDialogue] = useState("");
  const [newArtNote, setNewArtNote] = useState("");
  const [snapshotLabel, setSnapshotLabel] = useState("");
  const [showSnapshotForm, setShowSnapshotForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Relationship form
  const otherCharacters = allCharacters.filter((c) => c.id !== character.id);
  const [relTargetId, setRelTargetId] = useState(otherCharacters[0]?.id || "");
  const [relType, setRelType] = useState("");
  const [relNote, setRelNote] = useState("");

  const patchCharacter = (patch: Partial<CharacterSheet>) => {
    onChange({
      ...character,
      ...patch,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSaveSnapshot = () => {
    const label =
      snapshotLabel.trim() || `Pass ${character.revisionHistory.length + 1} Snapshot`;
    const snapshot: RevisionSnapshot = {
      id: `rev-${Date.now()}`,
      label,
      createdAt: new Date().toISOString(),
      summary: `${STAGE_LABELS[character.stage]} · ${character.logline.slice(0, 90) || "Saved state"}`,
      data: {
        name: character.name,
        epithet: character.epithet,
        role: character.role,
        stage: character.stage,
        logline: character.logline,
        rawDraftNotes: character.rawDraftNotes,
        visuals: {
          ...character.visuals,
          signatureProps: [...character.visuals.signatureProps],
        },
        psychology: {
          ...character.psychology,
          traitAxes: character.psychology.traitAxes.map((t) => ({ ...t })),
        },
        narrative: { ...character.narrative },
        voice: {
          ...character.voice,
          dialogueLines: [...character.voice.dialogueLines],
        },
        palette: character.palette.map((p) => ({ ...p })),
      },
    };
    patchCharacter({
      revisionCount: character.revisionCount + 1,
      revisionHistory: [snapshot, ...character.revisionHistory],
    });
    setSnapshotLabel("");
    setShowSnapshotForm(false);
    onNotify(`Saved snapshot "${label}".`);
  };

  const handleRestoreSnapshot = (snap: RevisionSnapshot) => {
    patchCharacter({
      name: snap.data.name,
      epithet: snap.data.epithet,
      role: snap.data.role,
      stage: snap.data.stage,
      logline: snap.data.logline,
      rawDraftNotes: snap.data.rawDraftNotes,
      visuals: {
        ...snap.data.visuals,
        signatureProps: [...snap.data.visuals.signatureProps],
      },
      psychology: {
        ...snap.data.psychology,
        traitAxes: snap.data.psychology.traitAxes.map((t) => ({ ...t })),
      },
      narrative: { ...snap.data.narrative },
      voice: {
        ...snap.data.voice,
        dialogueLines: [...snap.data.voice.dialogueLines],
      },
      palette: snap.data.palette.map((p) => ({ ...p })),
    });
    onNotify(`Restored "${snap.label}".`);
  };

  const handleUpdateSwatch = (id: string, patch: Partial<ColorSwatch>) => {
    patchCharacter({
      palette: character.palette.map((sw) =>
        sw.id === id ? { ...sw, ...patch } : sw
      ),
    });
  };

  const handleAddSwatch = () => {
    patchCharacter({
      palette: [
        ...character.palette,
        { id: `sw-${Date.now()}`, label: "Accent", hex: "#526071" },
      ],
    });
  };

  const handleRemoveSwatch = (id: string) => {
    patchCharacter({
      palette: character.palette.filter((sw) => sw.id !== id),
    });
  };

  const handleAddProp = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newProp.trim();
    if (!trimmed) return;
    patchCharacter({
      visuals: {
        ...character.visuals,
        signatureProps: [...character.visuals.signatureProps, trimmed],
      },
    });
    setNewProp("");
  };

  const handleRemoveProp = (idx: number) => {
    patchCharacter({
      visuals: {
        ...character.visuals,
        signatureProps: character.visuals.signatureProps.filter(
          (_, i) => i !== idx
        ),
      },
    });
  };

  const handleAddDialogue = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDialogue.trim();
    if (!trimmed) return;
    patchCharacter({
      voice: {
        ...character.voice,
        dialogueLines: [...character.voice.dialogueLines, trimmed],
      },
    });
    setNewDialogue("");
  };

  const handleRemoveDialogue = (idx: number) => {
    patchCharacter({
      voice: {
        ...character.voice,
        dialogueLines: character.voice.dialogueLines.filter((_, i) => i !== idx),
      },
    });
  };

  const handleAddArtNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newArtNote.trim();
    if (!trimmed) return;
    patchCharacter({
      artDirectionNotes: [...character.artDirectionNotes, trimmed],
    });
    setNewArtNote("");
  };

  const handleAddRelationship = (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = relTargetId || otherCharacters[0]?.id;
    if (!targetId || !relType.trim()) return;
    const rel: CharacterRelation = {
      id: `rel-${Date.now()}`,
      targetId,
      relationshipType: relType.trim(),
      note: relNote.trim(),
    };
    patchCharacter({
      relationships: [...character.relationships, rel],
    });
    setRelType("");
    setRelNote("");
  };

  const handleExportMarkdown = () => {
    const md = exportCharacterMarkdown(character, allCharacters);
    const slug = character.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    triggerFileDownload(
      md,
      `${formatIndex(character.index)}-${slug || "character"}-sheet.md`,
      "text/markdown"
    );
    onNotify("Exported character sheet as Markdown.");
  };

  return (
    <div className="mx-auto max-w-[1360px] px-6 py-8">
      {/* Quick Cast Switcher Strip */}
      <div className="no-print mb-6 flex items-center gap-1.5 overflow-x-auto border-b border-zinc-200 pb-4">
        {allCharacters.map((c) => {
          const active = c.id === character.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                onSelectCharacter(c.id);
                setConfirmDelete(false);
              }}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs transition-colors ${
                active
                  ? "bg-zinc-900 font-medium text-white"
                  : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-300 hover:text-zinc-900"
              }`}
            >
              <span
                className={`font-mono ${
                  active ? "text-zinc-300" : "text-zinc-400"
                }`}
              >
                {formatIndex(c.index)}
              </span>
              <span className="max-w-[130px] truncate">{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Sheet Utility Bar */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-zinc-500">Stage</span>
          <div className="inline-flex items-center gap-1 rounded-lg bg-zinc-200/60 p-1">
            {STAGES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => patchCharacter({ stage: st })}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  character.stage === st
                    ? "bg-white text-zinc-900 shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {STAGE_LABELS[st]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenCompare}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Enhance Draft
          </button>
          <button
            type="button"
            onClick={() => setShowSnapshotForm((v) => !v)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
          >
            <BookmarkPlus className="h-3.5 w-3.5" />
            Save Snapshot
          </button>
          <button
            type="button"
            onClick={handleExportMarkdown}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
          >
            <FileText className="h-3.5 w-3.5" />
            Export MD
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={() => onDuplicate(character)}
            aria-label="Duplicate character"
            title="Duplicate character"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          {allCharacters.length > 1 &&
            (!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                aria-label="Delete character"
                title="Delete character"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs">
                <span className="text-red-800">Delete sheet?</span>
                <button
                  type="button"
                  onClick={() => onDelete(character.id)}
                  className="font-semibold text-red-700 underline"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="text-zinc-600"
                >
                  Cancel
                </button>
              </div>
            ))}
        </div>
      </div>

      {/* Inline Snapshot Creator */}
      {showSnapshotForm && (
        <div className="no-print mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4">
          <input
            type="text"
            value={snapshotLabel}
            onChange={(e) => setSnapshotLabel(e.target.value)}
            placeholder={`Label (e.g. Pass ${character.revisionHistory.length + 1} — Coat silhouette update)`}
            className="min-w-[260px] flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSaveSnapshot}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800"
          >
            Save Version
          </button>
          <button
            type="button"
            onClick={() => setShowSnapshotForm(false)}
            className="px-2 py-2 text-xs text-zinc-500 hover:text-zinc-900"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Main 2-Column Editorial Character Sheet */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Reference Column */}
        <aside className="flex flex-col gap-8 lg:col-span-4">
          <PortraitFrame
            character={character}
            onUpdateImages={(imgPatch) => patchCharacter(imgPatch)}
          />

          {/* Color Palette */}
          <section className="border-t border-zinc-200 pt-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-medium text-zinc-900">
                Color Palette
              </h2>
              <button
                type="button"
                onClick={handleAddSwatch}
                className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Swatch
              </button>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              {character.palette.map((sw) => (
                <div
                  key={sw.id}
                  className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-2.5 py-2"
                >
                  <label className="relative h-7 w-7 shrink-0 cursor-pointer overflow-hidden rounded-md border border-black/15">
                    <input
                      type="color"
                      value={/^#[0-9A-Fa-f]{6}$/.test(sw.hex) ? sw.hex : "#555555"}
                      onChange={(e) =>
                        handleUpdateSwatch(sw.id, {
                          hex: e.target.value.toUpperCase(),
                        })
                      }
                      aria-label={`Pick color for ${sw.label}`}
                      className="absolute -inset-2 h-12 w-12 cursor-pointer opacity-0"
                    />
                    <span
                      className="block h-full w-full"
                      style={{ backgroundColor: sw.hex }}
                    />
                  </label>
                  <input
                    type="text"
                    value={sw.label}
                    onChange={(e) =>
                      handleUpdateSwatch(sw.id, { label: e.target.value })
                    }
                    aria-label="Swatch label"
                    className="min-w-0 flex-1 bg-transparent text-xs font-medium text-zinc-900 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={sw.hex}
                    onChange={(e) =>
                      handleUpdateSwatch(sw.id, { hex: e.target.value })
                    }
                    aria-label="Swatch hex code"
                    className="w-20 bg-transparent text-right font-mono text-xs text-zinc-500 uppercase focus:text-zinc-900 focus:outline-none"
                  />
                  {character.palette.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSwatch(sw.id)}
                      aria-label={`Remove ${sw.label}`}
                      className="no-print text-zinc-400 hover:text-red-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Vital Specifications */}
          <section className="border-t border-zinc-200 pt-6">
            <h2 className="font-display text-lg font-medium text-zinc-900">
              Vital Specifications
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-500">Age</span>
                <input
                  type="text"
                  value={character.vitals.age}
                  onChange={(e) =>
                    patchCharacter({
                      vitals: { ...character.vitals, age: e.target.value },
                    })
                  }
                  placeholder="e.g. 27"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-500">
                  Height ({cmToFeetInches(character.vitals.heightCm)})
                </span>
                <div className="relative">
                  <input
                    type="number"
                    min={100}
                    max={250}
                    value={character.vitals.heightCm}
                    onChange={(e) =>
                      patchCharacter({
                        vitals: {
                          ...character.vitals,
                          heightCm: Number(e.target.value) || 170,
                        },
                      })
                    }
                    className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-9 pl-3 font-mono text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono text-xs text-zinc-400">
                    cm
                  </span>
                </div>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-500">Pronouns</span>
                <input
                  type="text"
                  value={character.vitals.pronouns}
                  onChange={(e) =>
                    patchCharacter({
                      vitals: { ...character.vitals, pronouns: e.target.value },
                    })
                  }
                  placeholder="e.g. She / Her"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-500">Build</span>
                <input
                  type="text"
                  value={character.vitals.build}
                  onChange={(e) =>
                    patchCharacter({
                      vitals: { ...character.vitals, build: e.target.value },
                    })
                  }
                  placeholder="e.g. Wiry, narrow"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <label className="col-span-2 flex flex-col gap-1">
                <span className="text-xs text-zinc-500">Origin / Affiliation</span>
                <input
                  type="text"
                  value={character.vitals.origin}
                  onChange={(e) =>
                    patchCharacter({
                      vitals: { ...character.vitals, origin: e.target.value },
                    })
                  }
                  placeholder="District, faction, or workplace"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>
            </div>
          </section>
        </aside>

        {/* Right Editorial Dossier */}
        <div className="flex flex-col gap-10 lg:col-span-8">
          {/* 01. Identity & Premise */}
          <section className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span className="font-mono">
                Sheet {formatIndex(character.index)} · Revision{" "}
                {character.revisionCount}
              </span>
              <span>{STAGE_LABELS[character.stage]}</span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="sr-only" htmlFor="char-name">
                  Character Name
                </label>
                <input
                  id="char-name"
                  type="text"
                  value={character.name}
                  onChange={(e) => patchCharacter({ name: e.target.value })}
                  placeholder="Character Name"
                  className="w-full border-b border-transparent pb-1 font-display text-3xl font-medium tracking-tight text-zinc-900 transition-colors hover:border-zinc-200 focus:border-[#1D4ED8] focus:outline-none sm:text-4xl"
                />
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-500">Epithet / Title</span>
                <input
                  type="text"
                  value={character.epithet}
                  onChange={(e) => patchCharacter({ epithet: e.target.value })}
                  placeholder="e.g. The Field Archivist"
                  className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3 py-2 text-sm text-zinc-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-500">Ensemble Role</span>
                <input
                  type="text"
                  value={character.role}
                  onChange={(e) => patchCharacter({ role: e.target.value })}
                  placeholder="e.g. Protagonist / Investigator"
                  className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3 py-2 text-sm text-zinc-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1">
                <span className="text-xs text-zinc-500">Concept Logline</span>
                <textarea
                  rows={2}
                  value={character.logline}
                  onChange={(e) => patchCharacter({ logline: e.target.value })}
                  placeholder="One or two crisp sentences capturing who this character is and what drives them."
                  className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              </label>
            </div>
          </section>

          {/* 02. Visual Silhouette & Costume Notes */}
          <section className="border-t border-zinc-200 pt-8">
            <h2 className="font-display text-2xl font-medium text-zinc-900">
              01. Visual Silhouette & Costume
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Concrete shapes, fabrics, posture tells, and props that keep the
              design unmistakable across panels or scenes.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="text-xs font-medium text-zinc-700">
                  Silhouette Anchor & Garments
                </span>
                <textarea
                  rows={3}
                  value={character.visuals.silhouetteAnchor}
                  onChange={(e) =>
                    patchCharacter({
                      visuals: {
                        ...character.visuals,
                        silhouetteAnchor: e.target.value,
                      },
                    })
                  }
                  placeholder="Describe dominant outline shape, coat/collar geometry, footwear, and hair silhouette..."
                  className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-zinc-700">
                  Posture & Movement
                </span>
                <textarea
                  rows={3}
                  value={character.visuals.postureAndMovement}
                  onChange={(e) =>
                    patchCharacter({
                      visuals: {
                        ...character.visuals,
                        postureAndMovement: e.target.value,
                      },
                    })
                  }
                  placeholder="How they stand at rest, walk, or shift weight under stress..."
                  className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-zinc-700">
                  Distinguishing Marks & Habits
                </span>
                <textarea
                  rows={3}
                  value={character.visuals.distinguishingMarks}
                  onChange={(e) =>
                    patchCharacter({
                      visuals: {
                        ...character.visuals,
                        distinguishingMarks: e.target.value,
                      },
                    })
                  }
                  placeholder="Scars, callouses, nervous fidgets, wear patterns..."
                  className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              {/* Signature Props */}
              <div className="sm:col-span-2">
                <span className="text-xs font-medium text-zinc-700">
                  Signature Props
                </span>
                <ul className="mt-2 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
                  {character.visuals.signatureProps.length === 0 ? (
                    <li className="px-3.5 py-3 text-xs text-zinc-400">
                      No props added yet.
                    </li>
                  ) : (
                    character.visuals.signatureProps.map((prop, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm text-zinc-800"
                      >
                        <span>{prop}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveProp(idx)}
                          aria-label={`Remove ${prop}`}
                          className="no-print text-zinc-400 hover:text-red-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))
                  )}
                </ul>
                <form
                  onSubmit={handleAddProp}
                  className="no-print mt-2.5 flex gap-2"
                >
                  <input
                    type="text"
                    value={newProp}
                    onChange={(e) => setNewProp(e.target.value)}
                    placeholder="Add a tactile prop (e.g. Brass sighting compass)..."
                    className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Prop
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* 03. Psychology & Temperament */}
          <section className="border-t border-zinc-200 pt-8">
            <h2 className="font-display text-2xl font-medium text-zinc-900">
              02. Psychology & Internal Architecture
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-zinc-700">
                  Core Desire
                </span>
                <textarea
                  rows={2}
                  value={character.psychology.coreDesire}
                  onChange={(e) =>
                    patchCharacter({
                      psychology: {
                        ...character.psychology,
                        coreDesire: e.target.value,
                      },
                    })
                  }
                  placeholder="What do they pursue above all else?"
                  className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-zinc-700">
                    Deep Flaw
                  </span>
                  <textarea
                    rows={3}
                    value={character.psychology.deepFlaw}
                    onChange={(e) =>
                      patchCharacter({
                        psychology: {
                          ...character.psychology,
                          deepFlaw: e.target.value,
                        },
                      })
                    }
                    placeholder="The blind spot or contradiction that sabotages their own goals..."
                    className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-zinc-700">
                    Secret or Formative Wound
                  </span>
                  <textarea
                    rows={3}
                    value={character.psychology.secretOrWound}
                    onChange={(e) =>
                      patchCharacter({
                        psychology: {
                          ...character.psychology,
                          secretOrWound: e.target.value,
                        },
                      })
                    }
                    placeholder="What they conceal from the rest of the cast..."
                    className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </label>
              </div>

              {/* Trait Axes */}
              <div className="mt-2 rounded-xl border border-zinc-200 bg-white p-5">
                <h3 className="text-xs font-semibold text-zinc-900">
                  Temperament Axes
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {character.psychology.traitAxes.map((axis) => (
                    <div key={axis.id} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-600">{axis.leftLabel}</span>
                        <span className="font-mono text-zinc-400">
                          {axis.value}/10
                        </span>
                        <span className="text-zinc-600">{axis.rightLabel}</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={axis.value}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          patchCharacter({
                            psychology: {
                              ...character.psychology,
                              traitAxes: character.psychology.traitAxes.map(
                                (t) =>
                                  t.id === axis.id ? { ...t, value: val } : t
                              ),
                            },
                          });
                        }}
                        aria-label={`${axis.leftLabel} to ${axis.rightLabel}`}
                        className="folio-slider w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04. Backstory & Arc */}
          <section className="border-t border-zinc-200 pt-8">
            <h2 className="font-display text-2xl font-medium text-zinc-900">
              03. Backstory & Narrative Arc
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-zinc-700">
                  Origin Summary
                </span>
                <textarea
                  rows={3}
                  value={character.narrative.backstorySummary}
                  onChange={(e) =>
                    patchCharacter({
                      narrative: {
                        ...character.narrative,
                        backstorySummary: e.target.value,
                      },
                    })
                  }
                  placeholder="Key formative events before the story opens..."
                  className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-zinc-700">
                    Inciting Turning Point
                  </span>
                  <textarea
                    rows={3}
                    value={character.narrative.turningPoint}
                    onChange={(e) =>
                      patchCharacter({
                        narrative: {
                          ...character.narrative,
                          turningPoint: e.target.value,
                        },
                      })
                    }
                    placeholder="The moment their routine breaks and forces action..."
                    className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-zinc-700">
                    Arc Trajectory
                  </span>
                  <textarea
                    rows={3}
                    value={character.narrative.arcTrajectory}
                    onChange={(e) =>
                      patchCharacter({
                        narrative: {
                          ...character.narrative,
                          arcTrajectory: e.target.value,
                        },
                      })
                    }
                    placeholder="Who they are at the start vs. who they become..."
                    className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </label>
              </div>
            </div>
          </section>

          {/* 05. Voice & Dialogue */}
          <section className="border-t border-zinc-200 pt-8">
            <h2 className="font-display text-2xl font-medium text-zinc-900">
              04. Voice & Dialogue Samples
            </h2>
            <div className="mt-5 flex flex-col gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-zinc-700">
                  Speech Cadence & Verbal Habits
                </span>
                <textarea
                  rows={2}
                  value={character.voice.cadence}
                  onChange={(e) =>
                    patchCharacter({
                      voice: { ...character.voice, cadence: e.target.value },
                    })
                  }
                  placeholder="Sentence rhythm, vocabulary register, silence habits..."
                  className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </label>

              <div>
                <span className="text-xs font-medium text-zinc-700">
                  Signature Lines
                </span>
                <div className="mt-2 flex flex-col gap-2.5">
                  {character.voice.dialogueLines.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-400">
                      Add two or three lines that only this character would say.
                    </p>
                  ) : (
                    character.voice.dialogueLines.map((line, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3"
                      >
                        <p className="font-display text-base italic text-zinc-800">
                          “{line}”
                        </p>
                        <button
                          type="button"
                          onClick={() => handleRemoveDialogue(idx)}
                          aria-label="Remove dialogue line"
                          className="no-print mt-0.5 shrink-0 text-zinc-400 hover:text-red-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
                <form
                  onSubmit={handleAddDialogue}
                  className="no-print mt-2.5 flex gap-2"
                >
                  <input
                    type="text"
                    value={newDialogue}
                    onChange={(e) => setNewDialogue(e.target.value)}
                    placeholder="Write an in-character line of dialogue..."
                    className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Line
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* 06. Cast Relationships */}
          <section className="border-t border-zinc-200 pt-8">
            <h2 className="font-display text-2xl font-medium text-zinc-900">
              05. Cast Relationships
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Link {character.name} directly to other characters in your roster.
            </p>

            <div className="mt-4 flex flex-col gap-3">
              {character.relationships.length === 0 ? (
                <p className="rounded-lg border border-dashed border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-400">
                  No cast dynamics mapped yet.
                </p>
              ) : (
                character.relationships.map((rel) => {
                  const target = allCharacters.find(
                    (c) => c.id === rel.targetId
                  );
                  return (
                    <div
                      key={rel.id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-zinc-200 bg-white p-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <button
                            type="button"
                            onClick={() => target && onSelectCharacter(target.id)}
                            className="inline-flex items-center gap-1 font-medium text-zinc-900 hover:text-[#1D4ED8]"
                          >
                            {target
                              ? `${formatIndex(target.index)} · ${target.name}`
                              : "Removed Character"}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                          <span aria-hidden="true" className="text-zinc-300">
                            /
                          </span>
                          <span className="text-xs font-medium text-[#1D4ED8]">
                            {rel.relationshipType}
                          </span>
                        </div>
                        {rel.note && (
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                            {rel.note}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          patchCharacter({
                            relationships: character.relationships.filter(
                              (r) => r.id !== rel.id
                            ),
                          })
                        }
                        aria-label="Remove relationship"
                        className="no-print text-zinc-400 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {otherCharacters.length > 0 && (
              <form
                onSubmit={handleAddRelationship}
                className="no-print mt-4 grid grid-cols-1 gap-2.5 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-12"
              >
                <select
                  value={relTargetId || otherCharacters[0]?.id}
                  onChange={(e) => setRelTargetId(e.target.value)}
                  className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none sm:col-span-4"
                >
                  {otherCharacters.map((c) => (
                    <option key={c.id} value={c.id}>
                      {formatIndex(c.index)} · {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={relType}
                  onChange={(e) => setRelType(e.target.value)}
                  placeholder="Dynamic (e.g. Former Mentor)"
                  className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none sm:col-span-4"
                />
                <input
                  type="text"
                  value={relNote}
                  onChange={(e) => setRelNote(e.target.value)}
                  placeholder="Friction or bond note..."
                  className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none sm:col-span-12"
                />
                <div className="sm:col-span-12 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Link Character
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* 07. Art Direction Notes & Revision History */}
          <section className="grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-medium text-zinc-900">
                Art & Production Notes
              </h2>
              <ul className="mt-3 flex flex-col gap-2">
                {character.artDirectionNotes.length === 0 ? (
                  <li className="text-xs text-zinc-400">
                    No direction notes yet.
                  </li>
                ) : (
                  character.artDirectionNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-xs leading-relaxed text-zinc-700"
                    >
                      <span>{note}</span>
                      <button
                        type="button"
                        onClick={() =>
                          patchCharacter({
                            artDirectionNotes:
                              character.artDirectionNotes.filter(
                                (_, i) => i !== idx
                              ),
                          })
                        }
                        aria-label="Remove note"
                        className="no-print shrink-0 text-zinc-400 hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))
                )}
              </ul>
              <form
                onSubmit={handleAddArtNote}
                className="no-print mt-3 flex gap-2"
              >
                <input
                  type="text"
                  value={newArtNote}
                  onChange={(e) => setNewArtNote(e.target.value)}
                  placeholder="Add consistency note..."
                  className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
                >
                  Add
                </button>
              </form>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-zinc-500" />
                <h2 className="font-display text-xl font-medium text-zinc-900">
                  Revision History
                </h2>
              </div>
              <div className="mt-3 flex flex-col gap-2.5">
                {character.revisionHistory.length === 0 ? (
                  <p className="text-xs text-zinc-400">
                    Save a snapshot before major recreations so you can restore
                    earlier drafts anytime.
                  </p>
                ) : (
                  character.revisionHistory.map((snap) => (
                    <div
                      key={snap.id}
                      className="rounded-lg border border-zinc-200 bg-white p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-zinc-900">
                          {snap.label}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleRestoreSnapshot(snap)}
                          className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Restore
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">
                        {snap.summary}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-zinc-400">
                        {new Date(snap.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
