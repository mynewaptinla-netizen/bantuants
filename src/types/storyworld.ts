export interface StoryAct {
  id: string;
  numeral: string;
  title: string;
  setting: string;
  summary: string;
  stakes: string;
  featuredCharacterIds: string[];
}

export interface WorldLocation {
  id: string;
  name: string;
  district: string;
  elevation: string;
  coordinates: string;
  imageUrl: string | null;
  caption: string;
  description: string;
  atmosphericNote: string;
  residentCharacterIds: string[];
}

export interface WorldPillar {
  id: string;
  number: string;
  title: string;
  body: string;
}

export interface EpisodeBeat {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  logline: string;
  theme: string;
}

export interface IconicSpirit {
  id: string;
  name: string;
  spiritTitle: string;
  era: string;
  domain: string;
  summary: string;
  quote: string;
}

export interface FactionProfile {
  id: string;
  name: string;
  realm: string;
  stance: string;
  description: string;
}

export interface ProductionPhase {
  id: string;
  phase: string;
  window: string;
  status: string;
  milestones: string[];
}

export interface MovementPillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface PilotTeaserScene {
  heading: string;
  settingNote: string;
  soundtrackCue: string;
  beats: Array<{
    speaker: string;
    direction?: string;
    text: string;
  }>;
}

export interface StoryworldBible {
  title: string;
  subtitle?: string;
  tagline: string;
  billingLine: string;
  creatorCredit?: string;
  genre: string;
  format: string;
  aspectRatio: string;
  runtimeEstimate: string;
  settingName: string;
  heroImageUrl: string | null;
  heroCaption: string;
  logline: string;
  synopsis: string;
  directorStatement: string;
  acts: StoryAct[];
  locations: WorldLocation[];
  pillars: WorldPillar[];
  episodes?: EpisodeBeat[];
  iconicSpirits?: IconicSpirit[];
  factions?: FactionProfile[];
  productionPhases?: ProductionPhase[];
  movementPillars?: MovementPillar[];
  pilotTeaser?: PilotTeaserScene;
}
