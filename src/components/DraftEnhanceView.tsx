import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  CharacterSheet,
  EnhancementFocus,
  EnhancementProposal,
  RevisionSnapshot,
  STAGE_LABELS,
} from "../types/character";
import {
  compressImageFile,
  formatIndex,
  imageUrlToBase64,
} from "../utils/storage";
import { PortraitFrame } from "./PortraitFrame";

interface DraftEnhanceViewProps {
  character: CharacterSheet;
  allCharacters: CharacterSheet[];
  onChange: (updated: CharacterSheet) => void;
  onSelectCharacter: (id: string) => void;
  onOpenSheet: () => void;
  onNotify: (message: string) => void;
}

const FOCUS_OPTIONS: Array<{ id: EnhancementFocus; label: string }> = [
  { id: "full", label: "Full Sheet Recreation" },
  { id: "visuals", label: "Silhouette & Visuals" },
  { id: "psychology", label: "Psychology & Flaws" },
  { id: "voice", label: "Voice & Dialogue" },
  { id: "backstory", label: "Backstory & Arc" },
];

type ProposalSectionKey =
  | "identity"
  | "visuals"
  | "palette"
  | "psychology"
  | "narrative"
  | "voice"
  | "notes";

export const DraftEnhanceView: React.FC<DraftEnhanceViewProps> = ({
  character,
  allCharacters,
  onChange,
  onSelectCharacter,
  onOpenSheet,
  onNotify,
}) => {
  const [focusMode, setFocusMode] = useState<EnhancementFocus>("full");
  const [directorNotes, setDirectorNotes] = useState("");
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [proposal, setProposal] = useState<EnhancementProposal | null>(null);
  const [selectedSections, setSelectedSections] = useState<
    Record<ProposalSectionKey, boolean>
  >({
    identity: true,
    visuals: true,
    palette: true,
    psychology: true,
    narrative: true,
    voice: true,
    notes: true,
  });

  const handleRunEnhancement = async () => {
    setIsEnhancing(true);
    setErrorMessage(null);
    try {
      let draftImageBase64: string | undefined;
      let draftImageMimeType: string | undefined;

      const sourceImage = character.draftImageUrl || character.finalImageUrl;
      if (sourceImage) {
        const encoded = await imageUrlToBase64(sourceImage);
        if (encoded) {
          draftImageBase64 = encoded.base64;
          draftImageMimeType = encoded.mimeType;
        }
      }

      const resp = await fetch("/api/characters/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          character,
          rawDraftNotes: character.rawDraftNotes,
          focusMode,
          directorNotes,
          draftImageBase64,
          draftImageMimeType,
        }),
      });

      const payload = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(
          payload.error || `Enhancement request failed (${resp.status}).`
        );
      }

      if (!payload.enhancement) {
        throw new Error("No enhancement proposal returned.");
      }

      setProposal(payload.enhancement as EnhancementProposal);
      setSelectedSections({
        identity: true,
        visuals: true,
        palette: true,
        psychology: true,
        narrative: true,
        voice: true,
        notes: true,
      });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to enhance draft right now."
      );
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleApplyProposal = () => {
    if (!proposal) return;

    // Automatically snapshot current state before applying enhancement
    const autoSnapshot: RevisionSnapshot = {
      id: `rev-${Date.now()}`,
      label: `Before Pass ${character.revisionCount + 1}`,
      createdAt: new Date().toISOString(),
      summary: `Auto-saved before applying ${focusMode} enhancement`,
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

    const nextChar: CharacterSheet = {
      ...character,
      revisionCount: character.revisionCount + 1,
      stage: character.stage === "rough" ? "enhanced" : character.stage,
      updatedAt: new Date().toISOString(),
      revisionHistory: [autoSnapshot, ...character.revisionHistory],
    };

    if (selectedSections.identity) {
      if (proposal.suggestedName && proposal.suggestedName.trim()) {
        nextChar.name = proposal.suggestedName.trim();
      }
      nextChar.epithet = proposal.epithet || nextChar.epithet;
      nextChar.role = proposal.role || nextChar.role;
      nextChar.logline = proposal.logline || nextChar.logline;
    }

    if (selectedSections.visuals) {
      nextChar.visuals = {
        silhouetteAnchor:
          proposal.silhouetteAnchor || nextChar.visuals.silhouetteAnchor,
        postureAndMovement:
          proposal.postureAndMovement || nextChar.visuals.postureAndMovement,
        distinguishingMarks:
          proposal.distinguishingMarks || nextChar.visuals.distinguishingMarks,
        signatureProps:
          proposal.signatureProps?.length > 0
            ? proposal.signatureProps
            : nextChar.visuals.signatureProps,
      };
    }

    if (selectedSections.palette && proposal.palette?.length > 0) {
      nextChar.palette = proposal.palette.map((sw, idx) => ({
        id: `sw-${Date.now()}-${idx}`,
        label: sw.label,
        hex: sw.hex.startsWith("#") ? sw.hex.toUpperCase() : `#${sw.hex}`,
      }));
    }

    if (selectedSections.psychology) {
      nextChar.psychology = {
        ...nextChar.psychology,
        coreDesire: proposal.coreDesire || nextChar.psychology.coreDesire,
        deepFlaw: proposal.deepFlaw || nextChar.psychology.deepFlaw,
        secretOrWound:
          proposal.secretOrWound || nextChar.psychology.secretOrWound,
      };
    }

    if (selectedSections.narrative) {
      nextChar.narrative = {
        backstorySummary:
          proposal.backstorySummary || nextChar.narrative.backstorySummary,
        turningPoint:
          proposal.turningPoint || nextChar.narrative.turningPoint,
        arcTrajectory:
          proposal.arcTrajectory || nextChar.narrative.arcTrajectory,
      };
    }

    if (selectedSections.voice) {
      nextChar.voice = {
        cadence: proposal.voiceCadence || nextChar.voice.cadence,
        dialogueLines:
          proposal.dialogueLines?.length > 0
            ? proposal.dialogueLines
            : nextChar.voice.dialogueLines,
      };
    }

    if (selectedSections.notes && proposal.revisionNotes?.length > 0) {
      nextChar.artDirectionNotes = [
        ...proposal.revisionNotes,
        ...nextChar.artDirectionNotes,
      ].slice(0, 8);
    }

    onChange(nextChar);
    setProposal(null);
    onNotify(
      `Applied enhanced pass to ${nextChar.name} (previous version backed up in Revision History).`
    );
  };

  const handleQuickDraftUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const { dataUrl } = await compressImageFile(file);
      onChange({
        ...character,
        draftImageUrl: dataUrl,
        updatedAt: new Date().toISOString(),
      });
      onNotify("Attached rough draft sketch.");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Could not load sketch image."
      );
    }
  };

  const toggleSection = (key: ProposalSectionKey) => {
    setSelectedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="mx-auto max-w-[1360px] px-6 py-8">
      {/* Character Switcher Strip */}
      <div className="mb-6 flex items-center gap-1.5 overflow-x-auto border-b border-zinc-200 pb-4">
        {allCharacters.map((c) => {
          const active = c.id === character.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                onSelectCharacter(c.id);
                setProposal(null);
                setErrorMessage(null);
              }}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs transition-colors ${
                active
                  ? "bg-zinc-900 font-medium text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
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

      {/* Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-zinc-500">
            Draft Recreation Workbench · {formatIndex(character.index)} ·{" "}
            {STAGE_LABELS[character.stage]}
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-zinc-900 sm:text-4xl">
            Recreate & Enhance: {character.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenSheet}
          className="inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50 sm:self-auto"
        >
          Open Full Sheet
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 2-Column Workbench */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left: Rough Draft Input & Controls */}
        <section className="flex flex-col gap-6 rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-5">
          <div>
            <h2 className="font-display text-xl font-medium text-zinc-900">
              1. Original Draft Material
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Paste messy character brainstorms, old paragraphs, or upload your
              pencil sketch. Nothing is overwritten until you review and apply.
            </p>
          </div>

          {/* Rough Notes Editor */}
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-zinc-700">
              Raw Draft Notes
            </span>
            <textarea
              rows={8}
              value={character.rawDraftNotes}
              onChange={(e) =>
                onChange({
                  ...character,
                  rawDraftNotes: e.target.value,
                  updatedAt: new Date().toISOString(),
                })
              }
              placeholder="Paste your rough draft notes, early lore ideas, personality traits, or costume sketches in plain text..."
              className="rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3.5 py-3 text-sm leading-relaxed text-zinc-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
          </label>

          {/* Rough Sketch Quick Attach */}
          <div className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-[#F8F8F7] px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-800">
                Reference Sketch Image
              </p>
              <p className="truncate text-xs text-zinc-500">
                {character.draftImageUrl
                  ? "Rough draft sketch attached (used during enhancement)"
                  : character.finalImageUrl
                  ? "Final portrait attached (upload a rough sketch to compare)"
                  : "Optional — upload a rough drawing for visual analysis"}
              </p>
            </div>
            <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50">
              <Upload className="h-3.5 w-3.5" />
              {character.draftImageUrl ? "Replace" : "Upload"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  handleQuickDraftUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          {/* Enhancement Focus Selector */}
          <div>
            <span className="text-xs font-medium text-zinc-700">
              Enhancement Focus
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {FOCUS_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFocusMode(opt.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    focusMode === opt.id
                      ? "bg-zinc-900 text-white"
                      : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Director Instructions */}
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-zinc-700">
              Direction Notes (Optional)
            </span>
            <input
              type="text"
              value={directorNotes}
              onChange={(e) => setDirectorNotes(e.target.value)}
              placeholder="e.g. Make the silhouette sharper, older age, drier humor..."
              className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#1D4ED8] focus:outline-none"
            />
          </label>

          {errorMessage && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-xs leading-relaxed text-red-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleRunEnhancement}
            disabled={isEnhancing}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isEnhancing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Recreating & Enhancing Draft...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Enhance Draft Pass
              </>
            )}
          </button>
        </section>

        {/* Right: Visual Comparison + Structured Proposal Review */}
        <section className="flex flex-col gap-8 lg:col-span-7">
          {proposal ? (
            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200 pb-5">
                <div>
                  <p className="text-xs font-medium text-[#1D4ED8]">
                    Proposed Enhancement Ready
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-zinc-900">
                    Review & Select Improvements
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {proposal.enhancementSummary}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setProposal(null)}
                    className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
                  >
                    Discard
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyProposal}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Apply Selected
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-col divide-y divide-zinc-200">
                {/* Identity Diff */}
                <div className="py-4">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedSections.identity}
                      onChange={() => toggleSection("identity")}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span className="text-sm font-semibold text-zinc-900">
                      Identity & Premise
                    </span>
                  </label>
                  <div className="mt-3 grid grid-cols-1 gap-4 pl-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium text-zinc-400">Current</p>
                      <p className="mt-1 text-xs font-medium text-zinc-700">
                        {character.name} — {character.epithet} ({character.role})
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                        {character.logline || "Empty"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#1D4ED8]">Enhanced</p>
                      <p className="mt-1 text-xs font-medium text-zinc-900">
                        {proposal.suggestedName} — {proposal.epithet} ({proposal.role})
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-800">
                        {proposal.logline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visuals Diff */}
                <div className="py-4">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedSections.visuals}
                      onChange={() => toggleSection("visuals")}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span className="text-sm font-semibold text-zinc-900">
                      Visual Silhouette, Posture & Props
                    </span>
                  </label>
                  <div className="mt-3 space-y-2 pl-6 text-xs leading-relaxed text-zinc-800">
                    <p>
                      <span className="font-medium text-zinc-500">Silhouette: </span>
                      {proposal.silhouetteAnchor}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-500">Posture: </span>
                      {proposal.postureAndMovement}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-500">Marks: </span>
                      {proposal.distinguishingMarks}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-500">Props: </span>
                      {proposal.signatureProps.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* Palette Diff */}
                <div className="py-4">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedSections.palette}
                      onChange={() => toggleSection("palette")}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span className="text-sm font-semibold text-zinc-900">
                      Curated 5-Color Palette
                    </span>
                  </label>
                  <div className="mt-3 flex flex-wrap gap-3 pl-6">
                    {proposal.palette.map((sw, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <span
                          className="h-5 w-5 rounded-xs border border-black/15"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <span className="text-zinc-800">{sw.label}</span>
                        <span className="font-mono text-zinc-400">{sw.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Psychology Diff */}
                <div className="py-4">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedSections.psychology}
                      onChange={() => toggleSection("psychology")}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span className="text-sm font-semibold text-zinc-900">
                      Psychology, Flaw & Hidden Wound
                    </span>
                  </label>
                  <div className="mt-3 space-y-2 pl-6 text-xs leading-relaxed text-zinc-800">
                    <p>
                      <span className="font-medium text-zinc-500">Desire: </span>
                      {proposal.coreDesire}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-500">Flaw: </span>
                      {proposal.deepFlaw}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-500">Wound: </span>
                      {proposal.secretOrWound}
                    </p>
                  </div>
                </div>

                {/* Narrative Diff */}
                <div className="py-4">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedSections.narrative}
                      onChange={() => toggleSection("narrative")}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span className="text-sm font-semibold text-zinc-900">
                      Backstory & Arc Trajectory
                    </span>
                  </label>
                  <div className="mt-3 space-y-2 pl-6 text-xs leading-relaxed text-zinc-800">
                    <p>
                      <span className="font-medium text-zinc-500">Origin: </span>
                      {proposal.backstorySummary}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-500">Turning Point: </span>
                      {proposal.turningPoint}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-500">Arc: </span>
                      {proposal.arcTrajectory}
                    </p>
                  </div>
                </div>

                {/* Voice Diff */}
                <div className="py-4">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedSections.voice}
                      onChange={() => toggleSection("voice")}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span className="text-sm font-semibold text-zinc-900">
                      Voice Cadence & Dialogue Lines
                    </span>
                  </label>
                  <div className="mt-3 space-y-2 pl-6 text-xs leading-relaxed text-zinc-800">
                    <p>{proposal.voiceCadence}</p>
                    <div className="space-y-1.5 pt-1">
                      {proposal.dialogueLines.map((line, i) => (
                        <p key={i} className="font-display text-sm italic text-zinc-800">
                          “{line}”
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Art Direction Notes */}
                <div className="py-4">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedSections.notes}
                      onChange={() => toggleSection("notes")}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span className="text-sm font-semibold text-zinc-900">
                      Next-Pass Direction Notes
                    </span>
                  </label>
                  <ul className="mt-2 list-disc space-y-1 pl-10 text-xs text-zinc-700">
                    {proposal.revisionNotes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 rounded-xl border border-zinc-200 bg-white p-6 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <PortraitFrame
                  character={character}
                  defaultMode={
                    character.draftImageUrl && character.finalImageUrl
                      ? "split"
                      : undefined
                  }
                  onUpdateImages={(imgPatch) =>
                    onChange({
                      ...character,
                      ...imgPatch,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                />
              </div>
              <div className="flex flex-col justify-between gap-6 sm:col-span-6">
                <div>
                  <p className="text-xs font-medium text-zinc-500">
                    Current Sheet Snapshot
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-zinc-900">
                    {character.name}
                  </h2>
                  <p className="text-xs text-zinc-500">
                    {character.epithet} · {character.role}
                  </p>

                  <div className="mt-5 space-y-4 text-xs leading-relaxed">
                    <div>
                      <p className="font-medium text-zinc-500">Premise</p>
                      <p className="mt-0.5 text-zinc-800">
                        {character.logline || "Not written yet."}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-zinc-500">
                        Silhouette Anchor
                      </p>
                      <p className="mt-0.5 text-zinc-800">
                        {character.visuals.silhouetteAnchor || "Not defined yet."}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-zinc-500">Core Flaw</p>
                      <p className="mt-0.5 text-zinc-800">
                        {character.psychology.deepFlaw || "Not defined yet."}
                      </p>
                    </div>
                    {character.voice.dialogueLines[0] && (
                      <div>
                        <p className="font-medium text-zinc-500">Sample Voice</p>
                        <p className="mt-0.5 font-display text-sm italic text-zinc-800">
                          “{character.voice.dialogueLines[0]}”
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-zinc-200 pt-4 text-xs text-zinc-500">
                  {character.draftImageUrl && character.finalImageUrl ? (
                    <p>
                      Drag across the portrait to wipe between the original
                      rough pencil draft and the enhanced final pass.
                    </p>
                  ) : (
                    <p>
                      Upload both a Rough Draft sketch and a Final portrait to
                      unlock the interactive before-and-after comparison slider,
                      or click <strong>Enhance Draft Pass</strong> to recreate
                      the written sheet from your rough notes.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
