import type { RankEntry, Region, SummonerProfile } from "@/types/lol";

export const mockSummoner: SummonerProfile = {
  id: "sum_9f2a28",
  accountId: "acct_4b1d85",
  puuid: "puuid_mock_lolytics_001",
  name: "Faker",
  region: "NA",
  level: 482,
  profileIconId: 588,
  lastUpdated: "2 minutes ago"
};

export function makeMockSummoner(region: Region, name: string): SummonerProfile {
  return {
    ...mockSummoner,
    name,
    region
  };
}

export const mockRanks: RankEntry[] = [
  {
    queue: "Ranked Solo/Duo",
    tier: "Emerald",
    division: "II",
    lp: 64,
    wins: 88,
    losses: 66,
    winRate: 57,
    recentForm: ["W", "W", "L", "W", "W"],
    badgeTone: "emerald"
  },
  {
    queue: "Ranked Flex",
    tier: "Platinum",
    division: "I",
    lp: 21,
    wins: 36,
    losses: 32,
    winRate: 53,
    recentForm: ["L", "W", "W", "L", "W"],
    badgeTone: "cyan"
  },
  {
    queue: "Normal / Draft",
    tier: "Unranked",
    lp: 0,
    wins: 18,
    losses: 12,
    winRate: 60,
    recentForm: ["W", "W", "W", "L", "W"],
    badgeTone: "slate"
  }
];
