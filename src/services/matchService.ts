import { mockMatches } from "@/data/mockMatches";
import {
  getMatchById as getRiotMatchById,
  getRecentMatchIds,
  hasRiotApiKey,
  type RiotMatchDto,
  type RiotMatchParticipantDto,
  type RiotTeamDto
} from "@/services/riotApi";
import type { MatchParticipant, MatchSummary, QueueType, Region, TeamObjectives } from "@/types/lol";

const queueTypeById: Record<number, QueueType> = {
  400: "Normal Draft",
  420: "Ranked Solo",
  430: "Normal Draft",
  440: "Ranked Flex",
  450: "ARAM"
};

const DEFAULT_MATCH_COUNT = 25;
const MAX_MATCH_COUNT = 50;
const MATCH_DETAIL_BATCH_SIZE = 8;

const summonerSpellById: Record<number, string> = {
  1: "Cleanse",
  3: "Exhaust",
  4: "Flash",
  6: "Ghost",
  7: "Heal",
  11: "Smite",
  12: "Teleport",
  13: "Clarity",
  14: "Ignite",
  21: "Barrier"
};

const runeStyleById: Record<number, string> = {
  8000: "Precision",
  8100: "Domination",
  8200: "Sorcery",
  8300: "Inspiration",
  8400: "Resolve"
};

export async function getRecentMatches(
  region: Region,
  puuid: string
): Promise<MatchSummary[]> {
  if (!hasRiotApiKey() || isMockPuuid(puuid)) {
    return mockMatches;
  }

  try {
    const matchIds = await getRecentMatchIds(region, puuid, getMatchCount());
    const riotMatches = await getMatchDetailsInBatches(region, matchIds);

    const matches = riotMatches
      .map((match) => mapRiotMatchToSummary(match, puuid))
      .filter((match): match is MatchSummary => Boolean(match));

    return matches.length > 0 ? matches : mockMatches;
  } catch (error) {
    console.warn("Falling back to mock match data after Riot API error.", error);
    return mockMatches;
  }
}

export async function getMatchDetails(
  region: Region,
  matchId: string
): Promise<MatchSummary | null> {
  if (!hasRiotApiKey()) {
    return mockMatches.find((match) => match.id === matchId) ?? null;
  }

  try {
    const riotMatch = await getRiotMatchById(region, matchId);
    const firstPuuid = riotMatch.info.participants[0]?.puuid;

    if (!firstPuuid) {
      return null;
    }

    return mapRiotMatchToSummary(riotMatch, firstPuuid);
  } catch (error) {
    console.warn("Falling back to mock match detail after Riot API error.", error);
    return mockMatches.find((match) => match.id === matchId) ?? null;
  }
}

function mapRiotMatchToSummary(
  match: RiotMatchDto,
  puuid: string
): MatchSummary | null {
  const participants = match.info.participants;
  const player = participants.find((participant) => participant.puuid === puuid);

  if (!player) {
    return null;
  }

  const blueRiotTeam = participants.filter((participant) => participant.teamId === 100);
  const redRiotTeam = participants.filter((participant) => participant.teamId === 200);
  const blueKills = getTeamKills(blueRiotTeam);
  const redKills = getTeamKills(redRiotTeam);
  const durationSeconds = normalizeDurationSeconds(match.info.gameDuration);
  const durationMinutes = Math.max(1, durationSeconds / 60);
  const playerTeamKills = player.teamId === 100 ? blueKills : redKills;
  const playerItems = getItems(player);
  const playerRunes = getRuneStyles(player);
  const playerSpells = getSummonerSpells(player);
  const cs = getCs(player);
  const kdaRatio = getKdaRatio(player);
  const killParticipation = getKillParticipation(player, playerTeamKills);
  const blueTeam = blueRiotTeam.map((participant) =>
    mapParticipant(participant, blueKills, durationMinutes)
  );
  const redTeam = redRiotTeam.map((participant) =>
    mapParticipant(participant, redKills, durationMinutes)
  );

  addTeamBadges(blueTeam, didTeamWin(match, 100));
  addTeamBadges(redTeam, didTeamWin(match, 200));

  return {
    id: match.metadata.matchId,
    result: player.win ? "Victory" : "Defeat",
    queue: queueTypeById[match.info.queueId] ?? "Normal Draft",
    duration: formatDuration(durationSeconds),
    timeAgo: formatRelativeTime(getGameEndTimestamp(match, durationSeconds)),
    patch: formatPatch(match.info.gameVersion),
    achievements: getAchievements(player, killParticipation, kdaRatio, cs / durationMinutes),
    championName: player.championName,
    championTone: player.win ? "from-cyan-300 to-blue-300" : "from-fuchsia-300 to-pink-300",
    summonerSpells: playerSpells,
    runes: playerRunes,
    kills: player.kills,
    deaths: player.deaths,
    assists: player.assists,
    kdaRatio,
    cs,
    csPerMinute: roundOne(cs / durationMinutes),
    csDiffAt10: getCsDiffAt10(player),
    killParticipation,
    damageDealt: player.totalDamageDealtToChampions,
    visionScore: player.visionScore,
    controlWards: getControlWards(player),
    wardsPlaced: player.wardsPlaced,
    wardsKilled: player.wardsKilled,
    items: playerItems,
    blueTeam,
    redTeam,
    objectives: {
      blue: mapTeamObjectives(match.info.teams.find((team) => team.teamId === 100)),
      red: mapTeamObjectives(match.info.teams.find((team) => team.teamId === 200))
    },
    goldDifference: getTeamGold(blueRiotTeam) - getTeamGold(redRiotTeam)
  };
}

function mapParticipant(
  participant: RiotMatchParticipantDto,
  teamKills: number,
  durationMinutes: number
): MatchParticipant {
  const cs = getCs(participant);

  return {
    id: participant.puuid || String(participant.participantId),
    team: participant.teamId === 100 ? "blue" : "red",
    championName: participant.championName,
    summonerName: getSummonerDisplayName(participant),
    role: getParticipantRole(participant),
    rank: "Unranked",
    level: participant.champLevel,
    placement: getPlacementLabel(participant),
    summonerSpells: getSummonerSpells(participant),
    runes: getRuneStyles(participant),
    kills: participant.kills,
    deaths: participant.deaths,
    assists: participant.assists,
    damage: participant.totalDamageDealtToChampions,
    cs,
    csPerMinute: roundOne(cs / durationMinutes),
    csDiffAt10: getCsDiffAt10(participant),
    killParticipation: getKillParticipation(participant, teamKills),
    visionScore: participant.visionScore,
    controlWards: getControlWards(participant),
    wardsPlaced: participant.wardsPlaced,
    wardsKilled: participant.wardsKilled,
    items: getItems(participant)
  };
}

function getItems(participant: RiotMatchParticipantDto) {
  return [
    participant.item0,
    participant.item1,
    participant.item2,
    participant.item3,
    participant.item4,
    participant.item5,
    participant.item6
  ]
    .filter((itemId) => itemId > 0)
    .map(String);
}

function getSummonerSpells(participant: RiotMatchParticipantDto) {
  return [participant.summoner1Id, participant.summoner2Id].map(
    (spellId) => summonerSpellById[spellId] ?? "Flash"
  );
}

function getRuneStyles(participant: RiotMatchParticipantDto) {
  const styles = participant.perks?.styles ?? [];
  const runeStyles = styles
    .map((style) => runeStyleById[style.style])
    .filter((style): style is string => Boolean(style));

  return runeStyles.length > 0 ? runeStyles.slice(0, 2) : ["Precision", "Sorcery"];
}

function getSummonerDisplayName(participant: RiotMatchParticipantDto) {
  if (participant.riotIdGameName) {
    return participant.riotIdTagline
      ? `${participant.riotIdGameName}#${participant.riotIdTagline}`
      : participant.riotIdGameName;
  }

  return participant.summonerName ?? participant.championName;
}

function getPlacementLabel(participant: RiotMatchParticipantDto) {
  const position = participant.teamPosition || participant.individualPosition;
  const positionOrder: Record<string, string> = {
    TOP: "Top",
    JUNGLE: "Jungle",
    MIDDLE: "Mid",
    BOTTOM: "Bot",
    UTILITY: "Support"
  };

  return position ? positionOrder[position] ?? position : "Lane";
}

function getParticipantRole(participant: RiotMatchParticipantDto): MatchParticipant["role"] {
  const position = participant.teamPosition || participant.individualPosition;
  const roleMap: Record<string, MatchParticipant["role"]> = {
    TOP: "top",
    JUNGLE: "jungle",
    MIDDLE: "middle",
    BOTTOM: "bottom",
    UTILITY: "utility"
  };

  return position ? roleMap[position] : undefined;
}

function getCs(participant: RiotMatchParticipantDto) {
  return participant.totalMinionsKilled + participant.neutralMinionsKilled;
}

function getKdaRatio(participant: RiotMatchParticipantDto) {
  return roundOne((participant.kills + participant.assists) / Math.max(1, participant.deaths));
}

function getKillParticipation(participant: RiotMatchParticipantDto, teamKills: number) {
  const challengeKillParticipation = participant.challenges?.killParticipation;

  if (typeof challengeKillParticipation === "number") {
    return Math.round(challengeKillParticipation * 100);
  }

  return Math.round(((participant.kills + participant.assists) / Math.max(1, teamKills)) * 100);
}

function getCsDiffAt10(participant: RiotMatchParticipantDto) {
  return roundOne(participant.challenges?.maxCsAdvantageOnLaneOpponent ?? 0);
}

function getControlWards(participant: RiotMatchParticipantDto) {
  return participant.detectorWardsPlaced ?? participant.visionWardsBoughtInGame ?? 0;
}

function getTeamKills(participants: RiotMatchParticipantDto[]) {
  return participants.reduce((total, participant) => total + participant.kills, 0);
}

function getTeamGold(participants: RiotMatchParticipantDto[]) {
  return participants.reduce((total, participant) => total + participant.goldEarned, 0);
}

function mapTeamObjectives(team?: RiotTeamDto): TeamObjectives {
  return {
    dragons: team?.objectives.dragon.kills ?? 0,
    barons: team?.objectives.baron.kills ?? 0,
    towers: team?.objectives.tower.kills ?? 0,
    heralds: team?.objectives.riftHerald.kills ?? 0
  };
}

function didTeamWin(match: RiotMatchDto, teamId: 100 | 200) {
  return match.info.teams.find((team) => team.teamId === teamId)?.win ?? false;
}

function addTeamBadges(participants: MatchParticipant[], won: boolean) {
  const bestPlayer = participants
    .map((participant) => ({
      participant,
      score:
        participant.kills * 2 +
        participant.assists +
        participant.damage / 10000 +
        participant.cs / 100
    }))
    .sort((a, b) => b.score - a.score)[0]?.participant;

  if (!bestPlayer) {
    return;
  }

  if (won) {
    bestPlayer.isMvp = true;
  } else {
    bestPlayer.isAce = true;
  }
}

function getAchievements(
  participant: RiotMatchParticipantDto,
  killParticipation: number,
  kdaRatio: number,
  csPerMinute: number
) {
  const achievements: string[] = [];

  if (kdaRatio >= 4) {
    achievements.push("Pick Up Artist");
  }

  if (killParticipation >= 60) {
    achievements.push("Teamfight Threat");
  }

  if (participant.visionScore >= 25 || getControlWards(participant) >= 2) {
    achievements.push("No Control");
  }

  if (participant.totalDamageDealtToChampions >= 30000) {
    achievements.push("Damage Leader");
  }

  if (csPerMinute >= 7.5) {
    achievements.push("Farm Lead");
  }

  return achievements.length > 0 ? achievements.slice(0, 3) : ["Solid Performance"];
}

function getGameEndTimestamp(match: RiotMatchDto, durationSeconds: number) {
  return match.info.gameEndTimestamp ?? match.info.gameCreation + durationSeconds * 1000;
}

function normalizeDurationSeconds(duration: number) {
  return duration > 100000 ? Math.round(duration / 1000) : duration;
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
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
  return diffDays === 1 ? "Yesterday" : `${diffDays}d ago`;
}

function formatPatch(gameVersion: string) {
  const [major, minor] = gameVersion.split(".");
  return major && minor ? `P${major}.${minor}` : undefined;
}

function roundOne(value: number) {
  return Math.round(value * 10) / 10;
}

async function getMatchDetailsInBatches(region: Region, matchIds: string[]) {
  const matches: RiotMatchDto[] = [];

  for (let index = 0; index < matchIds.length; index += MATCH_DETAIL_BATCH_SIZE) {
    const batch = matchIds.slice(index, index + MATCH_DETAIL_BATCH_SIZE);
    const settledResults = await Promise.allSettled(
      batch.map((matchId) => getRiotMatchById(region, matchId))
    );

    for (const result of settledResults) {
      if (result.status === "fulfilled") {
        matches.push(result.value);
      } else {
        console.warn("Skipping one Riot match after detail fetch failed.", result.reason);
      }
    }
  }

  return matches;
}

function getMatchCount() {
  const requestedCount = Number(process.env.RIOT_MATCH_COUNT ?? DEFAULT_MATCH_COUNT);
  return Math.min(
    MAX_MATCH_COUNT,
    Math.max(1, Number.isFinite(requestedCount) ? requestedCount : DEFAULT_MATCH_COUNT)
  );
}

function isMockPuuid(puuid: string) {
  return puuid.startsWith("puuid_mock");
}
