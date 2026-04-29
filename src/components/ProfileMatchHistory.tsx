"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ChampionIcon } from "@/components/ChampionIcon";
import { CompactMatchCard } from "@/components/CompactMatchCard";
import { cn } from "@/lib/utils";
import type { MatchSummary, QueueType, Region } from "@/types/lol";

type ProfileMatchHistoryProps = {
  matches: MatchSummary[];
  region: Region;
};

type MatchFilter = "all" | "ranked-solo" | "ranked-flex" | "normal-draft";

const matchFilters: Array<{
  label: string;
  queue?: QueueType;
  value: MatchFilter;
}> = [
  { label: "All matches", value: "all" },
  { label: "Ranked Solo/Duo", queue: "Ranked Solo", value: "ranked-solo" },
  { label: "Ranked Flex", queue: "Ranked Flex", value: "ranked-flex" },
  { label: "Normal Draft", queue: "Normal Draft", value: "normal-draft" }
];

export function ProfileMatchHistory({ matches, region }: ProfileMatchHistoryProps) {
  const [matchFilter, setMatchFilter] = useState<MatchFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const filteredMatches = useMemo(
    () => filterMatches(matches, matchFilter, searchTerm),
    [matchFilter, matches, searchTerm]
  );
  const summary = getRecentSummary(filteredMatches);
  const hasActiveFilter = matchFilter !== "all" || searchTerm.trim().length > 0;

  return (
    <section className="min-w-0 space-y-4" id="overview">
      <div className="overflow-hidden rounded-xl border border-[#26324a] bg-[#111827] shadow-[0_18px_44px_rgba(0,0,0,0.24)]">
        <header className="grid gap-4 border-b border-[#26324a] bg-gradient-to-r from-[#132238] to-[#0f1f2f] p-4 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#14b8a6]">
              Match Stream
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-white">
              Recent performance
            </h2>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              aria-label="Match filter"
              className="h-10 rounded-lg border border-[#334155] bg-[#0f172a] px-3 text-xs font-semibold text-[#cbd5e1] outline-none transition focus:border-[#14b8a6]"
              onChange={(event) => setMatchFilter(event.target.value as MatchFilter)}
              value={matchFilter}
            >
              {matchFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
            <label className="flex h-10 min-w-0 items-center gap-2 rounded-lg border border-[#334155] bg-[#0f172a] px-3 text-xs text-[#64748b] transition focus-within:border-[#14b8a6] sm:w-[270px]">
              <Search className="h-4 w-4 shrink-0 text-[#14b8a6]" />
              <span className="sr-only">Champion filter</span>
              <input
                className="min-w-0 flex-1 bg-transparent text-[#e2e8f0] outline-none placeholder:text-[#64748b]"
                placeholder="Champion or teammate..."
                onChange={(event) => setSearchTerm(event.target.value)}
                value={searchTerm}
              />
            </label>
            <button
              className="grid h-10 w-10 place-items-center rounded-lg border border-[#334155] bg-[#0f172a] text-[#cbd5e1] transition hover:border-[#14b8a6] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!hasActiveFilter}
              onClick={() => {
                setMatchFilter("all");
                setSearchTerm("");
              }}
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        <div className="grid gap-3 p-4 lg:grid-cols-[170px_minmax(0,1fr)]">
          <div className="rounded-lg border border-[#26324a] bg-[#0f172a] p-4">
            <div className="flex items-center gap-3">
              <Donut value={summary.winRate} />
              <div>
                <p className="text-2xl font-black text-white">{summary.winRate}%</p>
                <p className="text-xs font-bold text-[#64748b]">Win rate</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold">
              <span className="rounded-md bg-[#064e3b] px-2 py-1 text-[#a7f3d0]">
                {summary.wins}W
              </span>
              <span className="rounded-md bg-[#7f1d1d] px-2 py-1 text-[#fecaca]">
                {summary.losses}L
              </span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <SummaryMetric
              detail={`${summary.averageKills} / ${summary.averageDeaths} / ${summary.averageAssists}`}
              label="Average KDA"
              value={summary.averageKda}
            />
            {summary.topChampions.map((champion) => (
              <div
                className="flex items-center gap-3 rounded-lg border border-[#26324a] bg-[#0f172a] p-4"
                key={champion.name}
              >
                <ChampionIcon name={champion.name} size="sm" />
                <SummaryMetric
                  detail={`${champion.games} games · ${champion.kda} KDA`}
                  label={champion.name}
                  tone={champion.winRate >= 60 ? "good" : "bad"}
                  value={`${champion.winRate}%`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3" id="matches">
        {filteredMatches.length > 0 ? (
          filteredMatches.map((match) => (
            <CompactMatchCard key={match.id} match={match} region={region} />
          ))
        ) : (
          <div className="rounded-lg border border-[#26324a] bg-[#111827] p-8 text-center">
            <p className="text-sm font-black text-white">No matches found</p>
            <p className="mt-2 text-sm font-medium text-[#94a3b8]">
              Try a different queue, champion, or teammate name.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function filterMatches(
  matches: MatchSummary[],
  matchFilter: MatchFilter,
  searchTerm: string
) {
  const selectedQueue = matchFilters.find((filter) => filter.value === matchFilter)?.queue;
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return matches.filter((match) => {
    if (selectedQueue && match.queue !== selectedQueue) {
      return false;
    }

    if (!normalizedSearch) {
      return true;
    }

    const haystack = [
      match.championName,
      match.queue,
      ...match.blueTeam.flatMap((participant) => [
        participant.summonerName,
        participant.championName
      ]),
      ...match.redTeam.flatMap((participant) => [
        participant.summonerName,
        participant.championName
      ])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedSearch);
  });
}

function Donut({ value }: { value: number }) {
  return (
    <div
      className="grid h-14 w-14 place-items-center rounded-full"
      style={{
        background: `conic-gradient(#14b8a6 ${value * 3.6}deg, #f43f5e 0deg)`
      }}
    >
      <div className="h-10 w-10 rounded-full bg-[#0f172a]" />
    </div>
  );
}

function SummaryMetric({
  detail,
  label,
  tone = "neutral",
  value
}: {
  detail: string;
  label: string;
  tone?: "bad" | "good" | "neutral";
  value: string;
}) {
  return (
    <div className={cn("min-w-0", tone === "neutral" && "rounded-lg border border-[#26324a] bg-[#0f172a] p-4")}>
      <p className="truncate text-xs font-bold uppercase tracking-[0.14em] text-[#64748b]">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 text-2xl font-black",
          tone === "good" && "text-[#34d399]",
          tone === "bad" && "text-[#fb7185]",
          tone === "neutral" && "text-white"
        )}
      >
        {value}
      </p>
      <p className="mt-1 truncate text-xs font-semibold text-[#94a3b8]">{detail}</p>
    </div>
  );
}

function getRecentSummary(matches: MatchSummary[]) {
  const wins = matches.filter((match) => match.result === "Victory").length;
  const losses = matches.length - wins;
  const winRate = matches.length > 0 ? Math.round((wins / matches.length) * 100) : 0;
  const totalKills = matches.reduce((sum, match) => sum + match.kills, 0);
  const totalDeaths = matches.reduce((sum, match) => sum + match.deaths, 0);
  const totalAssists = matches.reduce((sum, match) => sum + match.assists, 0);
  const championMap = new Map<
    string,
    {
      assists: number;
      deaths: number;
      games: number;
      kills: number;
      name: string;
      wins: number;
    }
  >();

  for (const match of matches) {
    const record = championMap.get(match.championName) ?? {
      assists: 0,
      deaths: 0,
      games: 0,
      kills: 0,
      name: match.championName,
      wins: 0
    };

    record.assists += match.assists;
    record.deaths += match.deaths;
    record.games += 1;
    record.kills += match.kills;
    record.wins += match.result === "Victory" ? 1 : 0;
    championMap.set(match.championName, record);
  }

  return {
    averageAssists: average(totalAssists, matches.length),
    averageDeaths: average(totalDeaths, matches.length),
    averageKda: average((totalKills + totalAssists) / Math.max(1, totalDeaths), 1),
    averageKills: average(totalKills, matches.length),
    losses,
    topChampions: Array.from(championMap.values())
      .sort((a, b) => b.games - a.games || b.wins - a.wins)
      .slice(0, 2)
      .map((champion) => ({
        games: champion.games,
        kda: average((champion.kills + champion.assists) / Math.max(1, champion.deaths), 1),
        name: champion.name,
        winRate: Math.round((champion.wins / champion.games) * 100)
      })),
    wins,
    winRate
  };
}

function average(value: number, count: number) {
  return (value / Math.max(1, count)).toFixed(1);
}
