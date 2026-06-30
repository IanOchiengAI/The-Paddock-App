export interface Driver {
  id: string;
  name: string;
  team: string;
  grid?: string;
}

export interface PredictionQuestion {
  id: string;
  question: string;
  category: string;
  options: string[];
  correctAnswer: string;
  isBonus?: boolean;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  icon: string;
}

export interface PowerUnitStats {
  manufacturer: string;
  avgQualyGap: string;
  reliability: number;
  dnfCount: number;
}

export interface UserPrediction {
  questionId: string;
  selectedAnswer: string;
}

export interface RaceResult {
  raceId: string;
  raceName: string;
  points: number;
  date: string;
  predictions: UserPrediction[];
}

// Ergast API Types
export interface ErgastRace {
  season: string;
  round: string;
  url: string;
  raceName: string;
  Circuit: {
    circuitId: string;
    url: string;
    circuitName: string;
    Location: {
      lat: string;
      long: string;
      locality: string;
      country: string;
    };
  };
  date: string;
  time: string;
}

export interface ErgastDriverStanding {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Driver: {
    driverId: string;
    permanentNumber: string;
    code: string;
    url: string;
    givenName: string;
    familyName: string;
    dateOfBirth: string;
    nationality: string;
  };
  Constructors: Array<{
    constructorId: string;
    url: string;
    name: string;
    nationality: string;
  }>;
}

export interface ErgastConstructorStanding {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Constructor: {
    constructorId: string;
    url: string;
    name: string;
    nationality: string;
  };
}

export interface ErgastResult {
  number: string;
  position: string;
  positionText: string;
  points: string;
  Driver: {
    driverId: string;
    code: string;
    givenName: string;
    familyName: string;
  };
  Constructor: {
    constructorId: string;
    name: string;
  };
  grid: string;
  laps: string;
  status: string;
  Time?: {
    millis: string;
    time: string;
  };
  FastestLap?: {
    rank: string;
    lap: string;
    Time: {
      time: string;
    };
    AverageSpeed: {
      units: string;
      speed: string;
    };
  };
}

export interface UserStats {
  totalPoints: number;
  streak: number;
  history: RaceResult[];
  predictions: UserPrediction[];
  dotdVotes?: Record<string, DOTDState>; // Keyed by race round/id
  lockedAnswers?: Record<string, Record<string, string>>; // Keyed by raceId, then questionId
  scoredRaces?: string[]; // List of raceIds already scored
  teamStatsProcessedRaces?: string[]; // List of raceIds already used for team stats
  viewedCircuits?: string[]; // List of circuit IDs viewed
  settings?: {
    notificationsEnabled: boolean;
    hasPromptedNotifications: boolean;
  };
  favoriteTeam?: string;
  favoriteDriverId?: string;
  hasCompletedOnboarding?: boolean;
  driverCardUrl?: string;
  lastRegenerationTimestamp?: number;
  schoolProgress?: {
    completedLessonIds: string[];
    quizResults: Record<string, boolean>;
    savedLessonIds: string[];
    knowledgeXP: number;
    lastLessonShownDate?: string;
    learningStreak: number;
    lastActivityDate?: string;
  };
  bingoXP?: number;
  bingoHistory?: BingoHistory;
  sillySeasonVotes?: Record<string, SillySeasonVote>;
  sillySeasonStats?: SillySeasonStats;
  archiveProgress?: Record<string, ArchiveProgress>;
  accuracyPct?: number;
  h2hRecord?: H2HRecord;
  userId?: string;
}

export interface H2HParticipant {
  userId: string | null;
  displayName: string | null;
  team: string | null;
  tier: string | null;
  predictions: UserPrediction[] | null;
  score: number | null;
}

export interface H2HChallenge {
  id: string; // Unique ID for local tracking
  code: string;
  raceRound: number;
  raceName: string;
  challenger: H2HParticipant;
  opponent: H2HParticipant;
  status: "pending" | "active" | "locked" | "completed" | "expired";
  winnerId: string | null; // userId or "draw"
  createdAt: string;
  expiresAt: string;
  taunt: string | null;
  xpStake: number;
}

export interface H2HRecord {
  wins: number;
  draws: number;
  losses: number;
}

export interface DOTDVote {
  driverId: string;
  reasons: string[];
}

export interface DOTDState {
  prediction: string | null;
  liveVote: DOTDVote | null;
  unsungHeroVote: string | null;
  paddockWinner?: string;
  officialWinner?: string;
}

export interface SeasonDOTD {
  driverId: string;
  paddockWins: number;
  officialWins: number;
  teamColor: string;
}

export interface LeaderboardEntry {
  username: string;
  points: number;
  rank: number;
}

export interface SeasonStats {
  wins: number;
  podiums: number;
  poles: number;
  totalPoints: number;
  avgFinishPosition: number;
  reliabilityScore: number;
  bestRace: string | null;
  dnfs: number;
  raceByRace: number[];
}

export interface TeamPerformance {
  id: string;
  name: string;
  primaryColour: string;
  secondaryColour: string;
  powerUnit: string;
  seasons: {
    2025: SeasonStats;
    2026: SeasonStats;
  };
  lastUpdated?: string;
}

export interface CircuitDNA {
  topSpeed: number;
  slowCorners: number;
  mediumCorners: number;
  fastCorners: number;
  drsZones: number;
  overtakingDifficulty: number;
  tyreWear: number;
  weatherWildcard: number;
  safetyCar5YearAvg: number;
  avgPitStops: number;
}

export interface HistoricWeather {
  dry: number;
  mixed: number;
  wet: number;
}

export interface RaceWinner {
  year: number;
  winner: string;
  team: string;
  startPos: number;
}

export interface StrategyWindow {
  lap: number;
  driver: string | null;
}

export interface ViableStrategy {
  id: string;
  label: string;
  compounds: string[];
  pitWindows: StrategyWindow[];
  notes: string;
}

export interface StrategyProfile {
  recommendedStops: number;
  viableStrategies: ViableStrategy[];
  pitTimeLoss: number;
  safetyCarProbability: number;
  overtakingDifficulty: number;
  tyreWearMultiplier: number;
}

export interface Circuit {
  id: string;
  name: string;
  country: string;
  flag: string;
  round: number;
  circuitLength: number;
  laps: number;
  raceDistance: number;
  lapRecord: string;
  lapRecordHolder: string;
  lapRecordYear: number;
  dnaStats: CircuitDNA;
  theOneStatThatDefinesThisCircuit: string;
  strategyInsight: string;
  historicWeather: HistoricWeather;
  last5Results: RaceWinner[];
  fastFact: string;
  historicWeatherNote?: string;
  coordinates: { lat: number; lon: number };
  collectibleUnlocked?: boolean;
  svgPath?: string;
  strategyProfile?: StrategyProfile;
}

export interface BingoEvent {
  id: string;
  label: string;
  emoji: string;
  probability: "high" | "medium" | "low" | "very_low";
}

export interface BingoCard {
  card: BingoEvent[][];
  marked: boolean[][];
  generatedAt: number;
  linesCompleted: string[]; // e.g., "row-0", "col-1", "diag-0"
  fullHouse: boolean;
}

export interface BingoHistory {
  [raceRound: string]: BingoCard;
}

export type RumourCategory =
  | "driver_move"
  | "contract_ext"
  | "team_politics"
  | "technical"
  | "commercial"
  | "new_team"
  | "engine_deal";

export type RumourReliability =
  "whisper" | "paddock" | "credible" | "confirmed" | "denied";

export type RumourStatus = "active" | "confirmed" | "denied" | "expired";

export interface Rumour {
  id: string;
  headline: string;
  summary: string;
  category: RumourCategory;
  subjects: {
    driver: string | null;
    fromTeam: string | null;
    toTeam: string | null;
  };
  reliability: RumourReliability;
  source: string;
  dateAdded: string;
  expiryDate: string;
  status: RumourStatus;
  resolution: string | null;
  resolutionDate: string | null;
  xpReward: number;
  communityVotes: {
    true: number;
    false: number;
    tooEarly: number;
  };
  paddyTake: string;
  relatedRumourIds: string[];
  tags: string[];
}

export interface SillySeasonStats {
  totalVotes: number;
  correctVotes: number;
  xpEarned: number;
  bestCall: string | null;
  contrarian: number;
}

export interface SillySeasonVote {
  vote: "true" | "false" | "tooEarly";
  votedAt: string;
  scored: boolean;
  xpEarned: number;
}

export interface ArchiveProgress {
  unlocked: boolean;
  unlockedAt: string | null;
  cardsRead: number;
  completed: boolean;
  completedAt: string | null;
  rating?: number;
}

export interface ArchiveBrief {
  id: string;
  title: string;
  subtitle: string;
  era: string;
  category:
    | "technical"
    | "championship"
    | "team"
    | "rivalry"
    | "comeback"
    | "tragedy"
    | "moment";
  totalCards: number;
  coverColour: string;
  unlockRequirement: {
    type: "free" | "accuracy" | "founding_season";
    threshold: number;
  };
  previewTeaser: string;
  generationBrief: string;
  tags: string[];
  isLive?: boolean;
}

export interface ArchiveCardData {
  cardNumber: number;
  type: "intro" | "stat" | "moment" | "quote" | "data" | "outcome" | "legacy";
  headline: string;
  body: string | null;
  statHighlight?: {
    primary: string;
    primaryLabel: string;
    secondary: string;
    secondaryLabel: string;
  } | null;
  quote?: {
    text: string;
    attribution: string;
    year: string;
  } | null;
  backgroundStyle: "gradient" | "stat_focused" | "quote_focused" | "split";
  accentColour: string;
  round?: number;
  raceName?: string;
  winner?: string;
  team?: string;
  generatedAt?: string;
}
