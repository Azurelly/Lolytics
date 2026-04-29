import type { ChampionStats } from "@/types/lol";

export const mockChampionStats: ChampionStats[] = [
  {
    championName: "Kai'Sa",
    games: 8,
    winRate: 63,
    averageKda: 4.8,
    averageCsPerMinute: 8.1,
    averageDamage: 28400,
    averageVision: 24,
    trend: "up"
  },
  {
    championName: "Ahri",
    games: 6,
    winRate: 75,
    averageKda: 5.2,
    averageCsPerMinute: 7.6,
    averageDamage: 23150,
    averageVision: 29,
    trend: "up"
  },
  {
    championName: "Lee Sin",
    games: 4,
    winRate: 50,
    averageKda: 3.1,
    averageCsPerMinute: 5.7,
    averageDamage: 18620,
    averageVision: 42,
    trend: "stable"
  },
  {
    championName: "Jinx",
    games: 3,
    winRate: 33,
    averageKda: 2.4,
    averageCsPerMinute: 7.9,
    averageDamage: 21780,
    averageVision: 19,
    trend: "down"
  }
];
