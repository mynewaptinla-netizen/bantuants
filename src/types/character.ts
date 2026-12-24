export type DraftStage = "rough" | "revision" | "enhanced" | "locked";

export type WorkspaceView =
  | "home"
  | "shop"
  | "travel"
  | "membership"
  | "roster"
  | "sheet"
  | "compare"
  | "matrix";

export type EnhancementFocus =
  | "full"
  | "visuals"
  | "psychology"
  | "voice"
  | "backstory";

export interface ColorSwatch {
  id: string;
  label: string;
  hex: string;
}

export interface TraitAxis {
  id: string;
  leftLabel: string;
  rightLabel: string;
  value: number; // 1 to 10
}

export interface CharacterRelation {
  id: string;
  targetId: string;
  relationshipType: string;
  note: string;
}

export interface RevisionSnapshot {
  id: string;
  label: string;
  createdAt: string;
  summary: string;
  data: {
    name: string;
    epithet: string;
    role: string;
    stage: DraftStage;
    logline: string;
    rawDraftNotes: string;
    visuals: CharacterVisuals;
    psychology: CharacterPsychology;
    narrative: CharacterNarrative;
    voice: CharacterVoice;
    palette: ColorSwatch[];
  };
}

export interface CharacterVitals {
  age: string;
  heightCm: number;
  build: string;
  pronouns: string;
  origin: string;
}

export interface CharacterVisuals {
  silhouetteAnchor: string;
  postureAndMovement: string;
  distinguishingMarks: string;
  signatureProps: string[];
}

export interface CharacterPsychology {
  coreDesire: string;
  deepFlaw: string;
  secretOrWound: string;
  traitAxes: TraitAxis[];
}

export interface CharacterNarrative {
  backstorySummary: string;
  turningPoint: string;
  arcTrajectory: string;
}

export interface CharacterVoice {
  cadence: string;
  dialogueLines: string[];
}

export interface CharacterSheet {
  id: string;
  index: number;
  name: string;
  epithet: string;
  role: string;
  stage: DraftStage;
  revisionCount: number;
  updatedAt: string;
  logline: string;
  rawDraftNotes: string;
  draftImageUrl: string | null;
  finalImageUrl: string | null;
  vitals: CharacterVitals;
  palette: ColorSwatch[];
  visuals: CharacterVisuals;
  psychology: CharacterPsychology;
  narrative: CharacterNarrative;
  voice: CharacterVoice;
  relationships: CharacterRelation[];
  revisionHistory: RevisionSnapshot[];
  artDirectionNotes: string[];
}

export interface EnhancementProposal {
  enhancementSummary: string;
  suggestedName: string;
  epithet: string;
  role: string;
  logline: string;
  silhouetteAnchor: string;
  postureAndMovement: string;
  distinguishingMarks: string;
  signatureProps: string[];
  palette: Array<{ label: string; hex: string }>;
  coreDesire: string;
  deepFlaw: string;
  secretOrWound: string;
  backstorySummary: string;
  turningPoint: string;
  arcTrajectory: string;
  voiceCadence: string;
  dialogueLines: string[];
  revisionNotes: string[];
}

export const STAGE_LABELS: Record<DraftStage, string> = {
  rough: "Rough Draft",
  revision: "In Revision",
  enhanced: "Enhanced",
  locked: "Production Locked",
};

export const DEFAULT_TRAIT_AXES: TraitAxis[] = [
  { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 5 },
  { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 5 },
  { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 5 },
  { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 5 },
];
