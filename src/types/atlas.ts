export type TimelinePhaseId = 'incursion' | 'reign' | 'siege';

export type FactionId =
  | 'doom-court'
  | 'thor-corps'
  | 'life-raft'
  | 'cabal'
  | 'rebels'
  | 'avengers-legacy'
  | 'x-men'
  | 'spider-totems'
  | 'cosmic'
  | 'extinction';

export type TagConfidence = 'verified-mcu' | 'comic-canon' | 'theory';

export type DomainCategory =
  | 'capital'
  | 'core'
  | 'northern'
  | 'eastern'
  | 'western'
  | 'southern-danger'
  | 'fringe'
  | 'orbital';

export interface DomainRecord {
  id: string;
  mapNumber: number;
  name: string;
  subtitle: string;
  category: DomainCategory;
  lat: number;
  lon: number;
  radiusWeight: number;
  colorHex: string;
  sourceReality: string;
  inspiredEvent: string;
  baron: string;
  baronTitle: string;
  summary: string;
  keyCharacters: string[];
  factions: FactionId[];
  neighbors: string[];
  isFlagship?: boolean;
  isSouthernThreat?: boolean;
  phaseNotes: Record<TimelinePhaseId, string>;
  comicIssues: string[];
  mcuTieSummary?: string;
  mcuConfidence?: TagConfidence;
  funFact: string;
}

export interface CharacterRecord {
  id: string;
  name: string;
  alias: string;
  homeDomainId: string;
  otherDomainIds?: string[];
  factions: FactionId[];
  role: string;
  statusInSecretWars: string;
  comicSummary: string;
  mcuActor?: string;
  mcuBridgeNote?: string;
  mcuConfidence?: TagConfidence;
  appearsInPhases: TimelinePhaseId[];
  sourceReality?: string;
  powers?: string[];
  bio?: string;
  allies?: string[];
  rivals?: string[];
  keyIssues?: string[];
  phaseArcs?: Partial<Record<TimelinePhaseId, string>>;
}

export interface FactionArc {
  fromDomainId: string;
  toDomainId: string;
  label: string;
  phases: TimelinePhaseId[];
  style: 'patrol' | 'alliance' | 'invasion' | 'rift';
}

export interface FactionRecord {
  id: FactionId;
  name: string;
  shortName: string;
  colorHex: string;
  crestAsset?: string;
  leader: string;
  summary: string;
  headquartersId: string;
  arcs: FactionArc[];
}

export interface TimelinePhaseRecord {
  id: TimelinePhaseId;
  order: 1 | 2 | 3;
  title: string;
  subtitle: string;
  summary: string;
  keyEvents: string[];
  accentHex: string;
}

export interface McuBridgeEntry {
  id: string;
  characterOrTeam: string;
  mcuActorOrGroup: string;
  group: 'doom' | 'fantastic-four' | 'avengers' | 'new-avengers' | 'x-men' | 'cosmic-mystic';
  doomsdayStatus: string;
  comicCounterpart: string;
  comicDomainId: string;
  bridgeExplanation: string;
  secretWarsWatchlist: string;
  confidence: TagConfidence;
  sources?: string[];
}

export interface ReadingOrderItem {
  id: string;
  tier: 'essential' | 'prelude' | 'flagship-tie-in' | 'deep-cut';
  title: string;
  issues: string;
  creator: string;
  whyRead: string;
  relatedDomainIds: string[];
}

export interface Origin1984Data {
  title: string;
  year: string;
  creators: string;
  summary: string;
  keyDifferences: { topic: string; era1984: string; era2015: string }[];
  iconicMoments: string[];
  mcuRelevance: string;
}

export interface AtlasAssets {
  textures: {
    albedo: string;
    bump: string;
    emissive: string;
  };
  crests: Partial<Record<FactionId, string>>;
  domainVignettes: Record<string, string>;
  characterPortraits?: Record<string, string>;
  credits?: {
    domains?: Record<string, string>;
    characters?: Record<string, string>;
  };
}

export type AtlasModalId = 'mcu-bridge' | 'reading-order' | 'origin-1984' | 'legend' | 'characters';
