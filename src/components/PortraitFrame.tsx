import React, { useEffect, useRef, useState } from "react";
import {
  Maximize2,
  Upload,
  X,
  Columns2,
  Trash2,
} from "lucide-react";
import { CharacterSheet } from "../types/character";
import { compressImageFile, formatIndex } from "../utils/storage";
import { CharacterPlateArtwork } from "./WorldPlateArtwork";

interface PortraitFrameProps {
  character: CharacterSheet;
  onUpdateImages?: (patch: {
    draftImageUrl?: string | null;
    finalImageUrl?: string | null;
  }) => void;
  compact?: boolean;
  defaultMode?: "final" | "draft" | "split";
}

export const PortraitFrame: React.FC<PortraitFrameProps> = ({
  character,
  onUpdateImages,
  compact = false,
  defaultMode,
}) => {
  const hasFinal = Boolean(character.finalImageUrl);
  const hasDraft = Boolean(character.draftImageUrl);
  const hasBoth = hasFinal && hasDraft;

  const initialMode: "final" | "draft" | "split" =
    defaultMode === "split" && hasBoth
      ? "split"
      : defaultMode === "draft" && hasDraft
      ? "draft"
      : hasFinal
      ? "final"
      : hasDraft
      ? "draft"
      : "final";

  const [mode, setMode] = useState<"final" | "draft" | "split">(initialMode);
  const [wipePercent, setWipePercent] = useState<number>(50);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [finalBroken, setFinalBroken] = useState(false);
  const [draftBroken, setDraftBroken] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const draftInputRef = useRef<HTMLInputElement>(null);
  const finalInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFinalBroken(false);
    setDraftBroken(false);
    setUploadError(null);
    if (defaultMode === "split" && character.finalImageUrl && character.draftImageUrl) {
      setMode("split");
    } else if (defaultMode === "draft" && character.draftImageUrl) {
      setMode("draft");
    } else if (character.finalImageUrl) {
      setMode("final");
    } else if (character.draftImageUrl) {
      setMode("draft");
    } else {
      setMode("final");
    }
  }, [character.id, character.finalImageUrl, character.draftImageUrl, defaultMode]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const handleFileUpload = async (
    target: "draft" | "final",
    file: File | undefined
  ) => {
    if (!file || !onUpdateImages) return;
    setUploadError(null);
    try {
      const { dataUrl } = await compressImageFile(file);
      if (target === "draft") {
        onUpdateImages({ draftImageUrl: dataUrl });
        setMode(character.finalImageUrl ? "split" : "draft");
      } else {
        onUpdateImages({ finalImageUrl: dataUrl });
        setMode("final");
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Could not process image."
      );
    }
  };

  const renderFallbackPlate = (label: string) => (
    <CharacterPlateArtwork
      character={character}
      theme="gallery"
      compact={compact}
      plateLabel={label}
    />
  );

  const activeImageUrl =
    mode === "draft" ? character.draftImageUrl : character.finalImageUrl;
  const activeIsBroken = mode === "draft" ? draftBroken : finalBroken;

  return (
    <div className="flex flex-col gap-3">
      {/* Mode bar when editable / non-compact */}
      {!compact && (hasDraft || hasFinal) && (
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 p-1">
            {hasFinal && (
              <button
                type="button"
                onClick={() => setMode("final")}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  mode === "final"
                    ? "bg-white text-zinc-900 shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                Enhanced
              </button>
            )}
            {hasDraft && (
              <button
                type="button"
                onClick={() => setMode("draft")}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  mode === "draft"
                    ? "bg-white text-zinc-900 shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                Rough Draft
              </button>
            )}
            {hasBoth && (
              <button
                type="button"
                onClick={() => setMode("split")}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  mode === "split"
                    ? "bg-white text-zinc-900 shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                Compare
              </button>
            )}
          </div>

          {activeImageUrl && !activeIsBroken && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open portrait fullscreen"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Main 3:4 Portrait Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white">
        {mode === "split" && hasBoth && !draftBroken && !finalBroken ? (
          <div className="relative h-full w-full select-none">
            {/* Base: Enhanced Final */}
            <img
              src={character.finalImageUrl!}
              alt={`${character.name} enhanced character design`}
              referrerPolicy="no-referrer"
              onError={() => setFinalBroken(true)}
              className="h-full w-full object-cover object-top"
            />
            {/* Clipped Overlay: Rough Draft */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - wipePercent}% 0 0)` }}
            >
              <img
                src={character.draftImageUrl!}
                alt={`${character.name} original rough draft sketch`}
                referrerPolicy="no-referrer"
                onError={() => setDraftBroken(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Vertical Divider */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#1D4ED8]"
              style={{ left: `${wipePercent}%` }}
            >
              <div className="absolute top-1/2 -left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#1D4ED8] bg-white text-[#1D4ED8] shadow-sm">
                <Columns2 className="h-3 w-3" />
              </div>
            </div>

            {/* Scrim labels */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pt-8 pb-2.5 text-xs font-medium text-white">
              <span>Rough Draft</span>
              <span>Enhanced</span>
            </div>

            {/* Accessible full-overlay range slider */}
            <input
              type="range"
              min={5}
              max={95}
              value={wipePercent}
              onChange={(e) => setWipePercent(Number(e.target.value))}
              aria-label="Compare rough draft and enhanced artwork"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        ) : activeImageUrl && !activeIsBroken ? (
          <img
            src={activeImageUrl}
            alt={`${character.name} ${mode === "draft" ? "rough draft sketch" : "character sheet illustration"}`}
            referrerPolicy="no-referrer"
            onError={() =>
              mode === "draft" ? setDraftBroken(true) : setFinalBroken(true)
            }
            className="h-full w-full object-cover object-top"
          />
        ) : (
          renderFallbackPlate(mode === "draft" ? "ROUGH DRAFT" : "MODEL PLATE")
        )}
      </div>

      {/* Upload / Replace Artwork controls */}
      {!compact && onUpdateImages && (
        <div className="no-print flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => draftInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
            >
              <Upload className="h-3.5 w-3.5" />
              {hasDraft ? "Replace Draft" : "Upload Draft"}
            </button>
            <button
              type="button"
              onClick={() => finalInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
            >
              <Upload className="h-3.5 w-3.5" />
              {hasFinal ? "Replace Final" : "Upload Final"}
            </button>
          </div>

          {(hasDraft || hasFinal) && (
            <div className="flex items-center justify-between text-xs text-zinc-500">
              {hasDraft ? (
                <button
                  type="button"
                  onClick={() => onUpdateImages({ draftImageUrl: null })}
                  className="inline-flex items-center gap-1 hover:text-red-600"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear draft image
                </button>
              ) : (
                <span />
              )}
              {hasFinal && (
                <button
                  type="button"
                  onClick={() => onUpdateImages({ finalImageUrl: null })}
                  className="inline-flex items-center gap-1 hover:text-red-600"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear final image
                </button>
              )}
            </div>
          )}

          {uploadError && (
            <p className="text-xs text-red-600">{uploadError}</p>
          )}

          <input
            ref={draftInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              handleFileUpload("draft", e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <input
            ref={finalInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              handleFileUpload("final", e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && activeImageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-6 backdrop-blur-xs"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${character.name} artwork viewer`}
        >
          <div
            className="relative flex max-h-[92vh] max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between text-white">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-zinc-400">
                  {formatIndex(character.index)}
                </span>
                <h3 className="font-display text-xl font-medium">
                  {character.name}
                </h3>
                <span className="text-sm text-zinc-400">
                  {mode === "draft" ? "Original Rough Draft" : "Enhanced Sheet Art"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={activeImageUrl}
              alt={character.name}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
