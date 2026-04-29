import { platformRouting, regionalRouting, type Region } from "@/types/lol";

const RIOT_API_REVALIDATE_SECONDS = Number(
  process.env.RIOT_API_REVALIDATE_SECONDS ?? 60
);

export type RiotAccountDto = {
  puuid: string;
  gameName: string;
  tagLine: string;
};

export type RiotSummonerDto = {
  id?: string;
  accountId?: string;
  puuid: string;
  profileIconId: number;
  revisionDate: number;
  summonerLevel: number;
};

export type RiotLeagueEntryDto = {
  leagueId: string;
  summonerId: string;
  queueType: string;
  tier: string;
  rank: string;
  leaguePoints: number;
  wins: number;
  losses: number;
};

export type RiotMatchDto = {
  metadata: {
    dataVersion: string;
    matchId: string;
    participants: string[];
  };
  info: {
    gameCreation: number;
    gameDuration: number;
    gameEndTimestamp?: number;
    gameMode: string;
    gameVersion: string;
    queueId: number;
    participants: RiotMatchParticipantDto[];
    teams: RiotTeamDto[];
  };
};

export type RiotMatchParticipantDto = {
  assists: number;
  challenges?: Record<string, number | undefined>;
  championName: string;
  champLevel: number;
  deaths: number;
  detectorWardsPlaced?: number;
  goldEarned: number;
  individualPosition?: string;
  item0: number;
  item1: number;
  item2: number;
  item3: number;
  item4: number;
  item5: number;
  item6: number;
  kills: number;
  neutralMinionsKilled: number;
  participantId: number;
  perks?: {
    styles?: Array<{
      style: number;
    }>;
  };
  puuid: string;
  riotIdGameName?: string;
  riotIdTagline?: string;
  summoner1Id: number;
  summoner2Id: number;
  summonerName?: string;
  teamId: 100 | 200;
  teamPosition?: string;
  totalDamageDealtToChampions: number;
  totalMinionsKilled: number;
  visionScore: number;
  visionWardsBoughtInGame?: number;
  wardsKilled: number;
  wardsPlaced: number;
  win: boolean;
};

export type RiotTeamDto = {
  teamId: 100 | 200;
  win: boolean;
  objectives: {
    baron: { kills: number };
    champion: { kills: number };
    dragon: { kills: number };
    inhibitor: { kills: number };
    riftHerald: { kills: number };
    tower: { kills: number };
  };
};

export class RiotApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly responseBody?: string
  ) {
    super(message);
    this.name = "RiotApiError";
  }
}

export function hasRiotApiKey() {
  return Boolean(getRiotApiKey());
}

export function getPlatformHost(region: Region) {
  return `https://${platformRouting[region]}.api.riotgames.com`;
}

export function getRegionalHost(region: Region) {
  return `https://${regionalRouting[region]}.api.riotgames.com`;
}

export async function getAccountByRiotId(
  region: Region,
  gameName: string,
  tagLine: string
) {
  return riotFetch<RiotAccountDto>(
    `${getRegionalHost(region)}/riot/account/v1/accounts/by-riot-id/${encodePath(
      gameName
    )}/${encodePath(tagLine)}`
  );
}

export async function getSummonerByPuuid(region: Region, puuid: string) {
  return riotFetch<RiotSummonerDto>(
    `${getPlatformHost(region)}/lol/summoner/v4/summoners/by-puuid/${encodePath(
      puuid
    )}`
  );
}

export async function getLeagueEntriesBySummonerId(
  region: Region,
  summonerId: string
) {
  return riotFetch<RiotLeagueEntryDto[]>(
    `${getPlatformHost(region)}/lol/league/v4/entries/by-summoner/${encodePath(
      summonerId
    )}`
  );
}

export async function getLeagueEntriesByPuuid(region: Region, puuid: string) {
  return riotFetch<RiotLeagueEntryDto[]>(
    `${getPlatformHost(region)}/lol/league/v4/entries/by-puuid/${encodePath(
      puuid
    )}`
  );
}

export async function getRecentMatchIds(
  region: Region,
  puuid: string,
  count = 10
) {
  const params = new URLSearchParams({
    start: "0",
    count: String(count)
  });

  return riotFetch<string[]>(
    `${getRegionalHost(region)}/lol/match/v5/matches/by-puuid/${encodePath(
      puuid
    )}/ids?${params.toString()}`
  );
}

export async function getMatchById(region: Region, matchId: string) {
  return riotFetch<RiotMatchDto>(
    `${getRegionalHost(region)}/lol/match/v5/matches/${encodePath(matchId)}`
  );
}

function getRiotApiKey() {
  return process.env.RIOT_API_KEY?.trim();
}

async function riotFetch<T>(url: string, attempt = 0): Promise<T> {
  const apiKey = getRiotApiKey();

  if (!apiKey) {
    throw new RiotApiError("Missing RIOT_API_KEY.");
  }

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "X-Riot-Token": apiKey
    },
    next: {
      revalidate: RIOT_API_REVALIDATE_SECONDS
    }
  });

  if (!response.ok) {
    const responseBody = await response.text().catch(() => "");

    if ((response.status === 429 || response.status >= 500) && attempt < 2) {
      await wait(350 * (attempt + 1));
      return riotFetch<T>(url, attempt + 1);
    }

    throw new RiotApiError(
      `Riot API request failed with ${response.status} ${response.statusText}.`,
      response.status,
      responseBody
    );
  }

  return response.json() as Promise<T>;
}

function encodePath(value: string) {
  return encodeURIComponent(value.trim());
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
