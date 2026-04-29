export const regions = [
  "NA",
  "EUW",
  "EUNE",
  "KR",
  "JP",
  "BR",
  "LAN",
  "LAS",
  "OCE",
  "TR",
  "RU"
] as const;

export type Region = (typeof regions)[number];

export const platformRouting: Record<Region, string> = {
  NA: "na1",
  EUW: "euw1",
  EUNE: "eun1",
  KR: "kr",
  JP: "jp1",
  BR: "br1",
  LAN: "la1",
  LAS: "la2",
  OCE: "oc1",
  TR: "tr1",
  RU: "ru"
};

export const regionalRouting: Record<Region, "americas" | "europe" | "asia" | "sea"> = {
  NA: "americas",
  BR: "americas",
  LAN: "americas",
  LAS: "americas",
  EUW: "europe",
  EUNE: "europe",
  TR: "europe",
  RU: "europe",
  KR: "asia",
  JP: "asia",
  OCE: "sea"
};

export type QueueType =
  | "Ranked Solo"
  | "Ranked Flex"
  | "Normal Draft"
  | "ARAM";

export type RankQueue = "Ranked Solo/Duo" | "Ranked Flex" | "Normal / Draft";

export type RankEntry = {
  queue: RankQueue;
  tier: string;
  division?: string;
  lp: number;
  wins: number;
  losses: number;
  winRate: number;
  recentForm: Array<"W" | "L">;
  badgeTone: "emerald" | "cyan" | "violet" | "gold" | "slate";
  history?: RankHistoryPoint[];
};

export type RankHistoryPoint = {
  gameIndex: number;
  tier: string;
  division: string;
  lp: number;
  lpDelta: number;
  result: "W" | "L";
  championName?: string;
};

export type SummonerProfile = {
  id: string;
  accountId: string;
  puuid: string;
  name: string;
  region: Region;
  level: number;
  profileIconId: number;
  lastUpdated: string;
};

export type MatchParticipant = {
  id: string;
  team: "blue" | "red";
  championName: string;
  summonerName: string;
  role?: "top" | "jungle" | "middle" | "bottom" | "utility";
  rank: string;
  level?: number;
  placement?: string;
  summonerSpells?: string[];
  runes?: string[];
  kills: number;
  deaths: number;
  assists: number;
  damage: number;
  cs: number;
  csPerMinute?: number;
  csDiffAt10?: number;
  killParticipation?: number;
  visionScore?: number;
  controlWards?: number;
  wardsPlaced?: number;
  wardsKilled?: number;
  items: string[];
  isMvp?: boolean;
  isAce?: boolean;
};

export type TeamObjectives = {
  dragons: number;
  barons: number;
  towers: number;
  heralds: number;
};

export type MatchSummary = {
  id: string;
  result: "Victory" | "Defeat";
  queue: QueueType;
  duration: string;
  timeAgo: string;
  patch?: string;
  lpDelta?: number;
  achievements?: string[];
  championName: string;
  championTone: string;
  summonerSpells: string[];
  runes: string[];
  kills: number;
  deaths: number;
  assists: number;
  kdaRatio: number;
  cs: number;
  csPerMinute: number;
  csDiffAt10?: number;
  killParticipation: number;
  damageDealt: number;
  visionScore: number;
  controlWards?: number;
  wardsPlaced?: number;
  wardsKilled?: number;
  items: string[];
  blueTeam: MatchParticipant[];
  redTeam: MatchParticipant[];
  objectives: {
    blue: TeamObjectives;
    red: TeamObjectives;
  };
  goldDifference: number;
};

export type ChampionStats = {
  championName: string;
  games: number;
  winRate: number;
  averageKda: number;
  averageCsPerMinute: number;
  averageDamage: number;
  averageVision: number;
  trend: "up" | "down" | "stable";
};

export function isRegion(value: string): value is Region {
  return regions.includes(value as Region);
}
