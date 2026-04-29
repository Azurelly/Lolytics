import { mockChampionStats } from "@/data/mockChampionStats";
import { makeMockSummoner, mockRanks } from "@/data/mockSummoner";
import { formatRiotId, parseRiotId } from "@/lib/riotId";
import {
  getAccountByRiotId,
  getLeagueEntriesByPuuid,
  getLeagueEntriesBySummonerId,
  getSummonerByPuuid,
  hasRiotApiKey,
  RiotApiError,
  type RiotLeagueEntryDto
} from "@/services/riotApi";
import type { ChampionStats, RankEntry, RankQueue, Region, SummonerProfile } from "@/types/lol";
import { winRate } from "@/lib/utils";

const RIOT_SOLO_QUEUE = "RANKED_SOLO_5x5";
const RIOT_FLEX_QUEUE = "RANKED_FLEX_SR";

export async function getSummonerByName(
  region: Region,
  name: string
): Promise<SummonerProfile | null> {
  const cleanName = name.trim();

  if (!cleanName || cleanName.toLowerCase() === "notfound") {
    return null;
  }

  const riotId = parseRiotId(cleanName);

  if (!hasRiotApiKey() || !riotId.tagLine) {
    return makeMockSummoner(region, cleanName);
  }

  try {
    const account = await getAccountByRiotId(region, riotId.gameName, riotId.tagLine);
    const summoner = await getSummonerByPuuid(region, account.puuid);

    return {
      id: summoner.id ?? summoner.puuid,
      accountId: summoner.accountId ?? summoner.puuid,
      puuid: summoner.puuid,
      name: formatRiotId(account.gameName, account.tagLine),
      region,
      level: summoner.summonerLevel,
      profileIconId: summoner.profileIconId,
      lastUpdated: formatRelativeTime(summoner.revisionDate)
    };
  } catch (error) {
    if (error instanceof RiotApiError && error.status === 404) {
      return null;
    }

    console.warn("Falling back to mock summoner data after Riot API error.", error);
    return makeMockSummoner(region, cleanName);
  }
}

export async function getSummonerRanks(
  region: Region,
  puuid: string
): Promise<RankEntry[]> {
  if (!hasRiotApiKey() || isMockPuuid(puuid)) {
    return mockRanks;
  }

  try {
    const entries = await getRankEntries(region, puuid);
    const soloEntry = entries.find((entry) => entry.queueType === RIOT_SOLO_QUEUE);
    const flexEntry = entries.find((entry) => entry.queueType === RIOT_FLEX_QUEUE);

    return [
      soloEntry
        ? mapLeagueEntry(soloEntry, "Ranked Solo/Duo")
        : makeUnrankedEntry("Ranked Solo/Duo"),
      flexEntry ? mapLeagueEntry(flexEntry, "Ranked Flex") : makeUnrankedEntry("Ranked Flex"),
      mockRanks.find((rank) => rank.queue === "Normal / Draft") ?? makeUnrankedEntry("Normal / Draft")
    ];
  } catch (error) {
    console.warn("Falling back to unranked rank data after Riot API error.", error);
    return [
      makeUnrankedEntry("Ranked Solo/Duo"),
      makeUnrankedEntry("Ranked Flex"),
      mockRanks.find((rank) => rank.queue === "Normal / Draft") ?? makeUnrankedEntry("Normal / Draft")
    ];
  }
}

export async function getChampionStats(
  region: Region,
  puuid: string
): Promise<ChampionStats[]> {
  void region;
  void puuid;
  return mockChampionStats;
}

function mapLeagueEntry(entry: RiotLeagueEntryDto, queue: RankQueue): RankEntry {
  return {
    queue,
    tier: formatTier(entry.tier),
    division: entry.rank,
    lp: entry.leaguePoints,
    wins: entry.wins,
    losses: entry.losses,
    winRate: winRate(entry.wins, entry.losses),
    recentForm: makeRecentForm(entry.wins, entry.losses),
    badgeTone: getBadgeTone(entry.tier)
  };
}

async function getRankEntries(region: Region, puuid: string) {
  try {
    return await getLeagueEntriesByPuuid(region, puuid);
  } catch (error) {
    const summoner = await getSummonerByPuuid(region, puuid);

    if (!summoner.id) {
      throw error;
    }

    return getLeagueEntriesBySummonerId(region, summoner.id);
  }
}

function makeUnrankedEntry(queue: RankQueue): RankEntry {
  return {
    queue,
    tier: "Unranked",
    lp: 0,
    wins: 0,
    losses: 0,
    winRate: 0,
    recentForm: ["L", "L", "L", "L", "L"],
    badgeTone: "slate"
  };
}

function getBadgeTone(tier: string): RankEntry["badgeTone"] {
  const normalizedTier = tier.toUpperCase();

  if (["MASTER", "GRANDMASTER", "CHALLENGER"].includes(normalizedTier)) {
    return "violet";
  }

  if (["DIAMOND", "EMERALD"].includes(normalizedTier)) {
    return "emerald";
  }

  if (["PLATINUM", "SILVER"].includes(normalizedTier)) {
    return "cyan";
  }

  if (["GOLD"].includes(normalizedTier)) {
    return "gold";
  }

  return "slate";
}

function makeRecentForm(wins: number, losses: number): Array<"W" | "L"> {
  const winHeavy = wins >= losses;
  return winHeavy ? ["W", "W", "L", "W", "W"] : ["L", "W", "L", "L", "W"];
}

function formatTier(tier: string) {
  const lowerTier = tier.toLowerCase();
  return lowerTier.charAt(0).toUpperCase() + lowerTier.slice(1);
}

function formatRelativeTime(timestamp: number) {
  const diffMs = Math.max(0, Date.now() - timestamp);
  const diffMinutes = Math.floor(diffMs / 60000);

  if (diffMinutes < 1) {
    return "just now";
  }

  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function isMockPuuid(puuid: string) {
  return puuid.startsWith("puuid_mock");
}
