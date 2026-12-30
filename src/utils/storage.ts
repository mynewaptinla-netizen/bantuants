import { CharacterSheet, STAGE_LABELS } from "../types/character";
import { STARTER_CAST } from "../data/starterCast";

const STORAGE_KEY = "batc_character_sheets_v2";
const HEIGHT_SYNC_KEY = "batc_height_sync_2026_12_09";
const PORTRAIT_SYNC_KEY = "batc_portraits_sync_2026_12_29_v6";
const COPY_SYNC_KEY = "batc_copy_sync_2026_12_29_v1";

const CANON_HEIGHT_UPDATES: Record<string, number> = {
  "char-01": 185, // Kamau
  "char-02": 180, // Fina
  "char-04": 155, // Bytez
  "char-05": 180, // Princess Zaida
};

const CANON_PORTRAIT_SYNC_IDS = new Set([
  "char-01",
  "char-02",
  "char-03",
  "char-06",
  "char-07",
  "char-08",
  "char-09",
]);

export function loadCharacters(): CharacterSheet[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(HEIGHT_SYNC_KEY, "1");
      localStorage.setItem(PORTRAIT_SYNC_KEY, "1");
      localStorage.setItem(COPY_SYNC_KEY, "1");
      return STARTER_CAST;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return STARTER_CAST;
    const starterById = new Map(STARTER_CAST.map((c) => [c.id, c]));
    const needsHeightSync = !localStorage.getItem(HEIGHT_SYNC_KEY);
    const needsPortraitSync = !localStorage.getItem(PORTRAIT_SYNC_KEY);
    const needsCopySync = !localStorage.getItem(COPY_SYNC_KEY);

    let didMutate = needsHeightSync || needsPortraitSync || needsCopySync;

    const migrated = (parsed as CharacterSheet[]).map((char) => {
      const starter = starterById.get(char.id);
      let nextChar = char;

      if (needsHeightSync && CANON_HEIGHT_UPDATES[char.id] !== undefined) {
        nextChar = {
          ...nextChar,
          vitals: {
            ...nextChar.vitals,
            heightCm: CANON_HEIGHT_UPDATES[char.id],
          },
        };
      }

      if (starter) {
        if (needsCopySync && starter.logline && nextChar.logline !== starter.logline) {
          nextChar = {
            ...nextChar,
            logline: starter.logline,
          };
          didMutate = true;
        }

        const shouldForcePortrait =
          needsPortraitSync &&
          CANON_PORTRAIT_SYNC_IDS.has(char.id) &&
          starter.finalImageUrl &&
          nextChar.finalImageUrl !== starter.finalImageUrl;

        if (
          shouldForcePortrait ||
          (!nextChar.finalImageUrl && starter.finalImageUrl)
        ) {
          nextChar = {
            ...nextChar,
            finalImageUrl: starter.finalImageUrl,
          };
          didMutate = true;
        }

        if (
          needsPortraitSync &&
          char.id === "char-08" &&
          nextChar.name === "Priest Makorokoro"
        ) {
          nextChar = {
            ...nextChar,
            name: starter.name,
          };
          didMutate = true;
        }

        const existingTargets = new Set(
          (nextChar.relationships || []).map((r) => r.targetId)
        );
        const missingRels = starter.relationships.filter(
          (r) => !existingTargets.has(r.targetId)
        );
        if (missingRels.length > 0) {
          nextChar = {
            ...nextChar,
            relationships: [...(nextChar.relationships || []), ...missingRels],
          };
          didMutate = true;
        }
      }

      return nextChar;
    });

    if (didMutate) {
      localStorage.setItem(HEIGHT_SYNC_KEY, "1");
      localStorage.setItem(PORTRAIT_SYNC_KEY, "1");
      localStorage.setItem(COPY_SYNC_KEY, "1");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    }

    return migrated;
  } catch {
    return STARTER_CAST;
  }
}

export function saveCharacters(characters: CharacterSheet[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
    return true;
  } catch (err) {
    console.warn("Unable to persist character roster to localStorage:", err);
    return false;
  }
}

export function resetStarterCast(): CharacterSheet[] {
  saveCharacters(STARTER_CAST);
  return STARTER_CAST;
}

export function cmToFeetInches(cm: number): string {
  if (!cm || Number.isNaN(cm)) return "—";
  const totalInches = Math.round(cm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}

export function formatIndex(index: number): string {
  return String(index).padStart(2, "0");
}

export function compressImageFile(
  file: File,
  maxDimension = 1080,
  quality = 0.84
): Promise<{ dataUrl: string; base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable."));
          return;
        }
        ctx.fillStyle = "#F8F8F7";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const mimeType = "image/jpeg";
        const dataUrl = canvas.toDataURL(mimeType, quality);
        const base64 = dataUrl.split(",")[1] || "";
        resolve({ dataUrl, base64, mimeType });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function imageUrlToBase64(
  url: string
): Promise<{ base64: string; mimeType: string } | null> {
  try {
    if (url.startsWith("data:")) {
      const match = url.match(/^data:([^;]+);base64,(.+)$/);
      if (!match) return null;
      return { mimeType: match[1], base64: match[2] };
    }
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const blob = await resp.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = String(reader.result || "");
        const match = result.match(/^data:([^;]+);base64,(.+)$/);
        if (!match) resolve(null);
        else resolve({ mimeType: match[1], base64: match[2] });
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function exportCharacterMarkdown(
  char: CharacterSheet,
  allCharacters: CharacterSheet[]
): string {
  const relLines =
    char.relationships.length > 0
      ? char.relationships
          .map((r) => {
            const target = allCharacters.find((c) => c.id === r.targetId);
            return `- **${target ? target.name : "Unknown"}** (${r.relationshipType}): ${r.note}`;
          })
          .join("\n")
      : "- None mapped yet";

  const paletteLines = char.palette
    .map((sw) => `- ${sw.label}: \`${sw.hex}\``)
    .join("\n");

  const propsLines =
    char.visuals.signatureProps.length > 0
      ? char.visuals.signatureProps.map((p) => `- ${p}`).join("\n")
      : "- None specified";

  const dialogueLines =
    char.voice.dialogueLines.length > 0
      ? char.voice.dialogueLines.map((l) => `> "${l}"`).join("\n\n")
      : "> No sample lines yet.";

  return `# ${formatIndex(char.index)}. ${char.name} — ${char.epithet}

**Role:** ${char.role}  
**Stage:** ${STAGE_LABELS[char.stage]} · Revision ${char.revisionCount}  
**Vitals:** Age ${char.vitals.age || "—"} · Height ${char.vitals.heightCm} cm (${cmToFeetInches(char.vitals.heightCm)}) · ${char.vitals.build || "—"} · ${char.vitals.pronouns || "—"} · Origin: ${char.vitals.origin || "—"}

## Premise
${char.logline || "_No premise written yet._"}

## Visual Silhouette & Design
- **Silhouette Anchor:** ${char.visuals.silhouetteAnchor || "—"}
- **Posture & Movement:** ${char.visuals.postureAndMovement || "—"}
- **Distinguishing Marks:** ${char.visuals.distinguishingMarks || "—"}

### Signature Props
${propsLines}

### Color Palette
${paletteLines}

## Psychology
- **Core Desire:** ${char.psychology.coreDesire || "—"}
- **Deep Flaw:** ${char.psychology.deepFlaw || "—"}
- **Secret / Wound:** ${char.psychology.secretOrWound || "—"}

## Backstory & Arc
- **Origin Summary:** ${char.narrative.backstorySummary || "—"}
- **Turning Point:** ${char.narrative.turningPoint || "—"}
- **Arc Trajectory:** ${char.narrative.arcTrajectory || "—"}

## Voice & Dialogue
- **Cadence:** ${char.voice.cadence || "—"}

${dialogueLines}

## Cast Relationships
${relLines}

## Original Rough Draft Notes
${char.rawDraftNotes || "_None recorded._"}
`;
}

export function triggerFileDownload(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
