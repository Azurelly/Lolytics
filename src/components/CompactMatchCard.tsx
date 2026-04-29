"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Eye } from "lucide-react";
import { ChampionIcon } from "@/components/ChampionIcon";
import { ItemIcon } from "@/components/ItemIcon";
import { MatchDetails } from "@/components/MatchDetails";
import { SummonerNameLink } from "@/components/SummonerNameLink";
import { laneRoleIconUrl, type LaneRole } from "@/lib/lolAssets";
import { cn } from "@/lib/utils";
import type { MatchParticipant, MatchSummary, Region } from "@/types/lol";

type CompactMatchCardProps = {
  match: MatchSummary;
  region: Region;
};

export function CompactMatchCard({ match, region }: CompactMatchCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isWin = match.result === "Victory";
  const isRanked = match.queue === "Ranked Solo" || match.queue === "Ranked Flex";
  const items = match.items.length > 0 ? match.items.slice(0, 7) : ["3340"];

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-lg border bg-[#111827] shadow-[0_14px_32px_rgba(0,0,0,0.2)] transition-colors",
        isWin
          ? "border-[#145e63] hover:bg-[#122036]"
          : "border-[#7f1d1d] hover:bg-[#211524]"
      )}
    >
      <div
        className={cn(
          "absolute inset-y-0 left-0 w-2",
          isWin ? "bg-gradient-to-b from-[#14b8a6] to-[#2563eb]" : "bg-gradient-to-b from-[#f43f5e] to-[#7f1d1d]"
        )}
      />
      <div
        className="relative grid w-full min-w-0 gap-3 px-3 py-3 pl-5 text-left xl:grid-cols-[78px_118px_82px_94px_120px_minmax(220px,1fr)_34px] xl:items-center xl:gap-3"
      >
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.12em] text-white">
            {formatQueueLabel(match.queue)}
          </p>
          <p className="mt-1 text-xs font-bold text-[#94a3b8]">{match.timeAgo}</p>
          <div
            className={cn(
              "mt-2 inline-flex items-center gap-2 rounded-md px-2.5 py-1",
              isWin ? "bg-[#0f766e]" : "bg-[#991b1b]"
            )}
          >
            <span className="h-2 w-2 rounded-full bg-white" />
            <span className="text-[11px] font-black uppercase text-white">
              {isWin ? "Win" : "Loss"}
            </span>
          </div>
          <p className="mt-1 text-[11px] font-semibold text-[#64748b]">{match.duration}</p>
          {isRanked ? <LpDeltaBadge lpDelta={match.lpDelta} /> : null}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative shrink-0">
            <ChampionIcon name={match.championName} size="md" tone={match.championTone} />
            <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-md border-2 border-[#111827] bg-[#1f2937]">
              <LaneIcon role={getMainRole(match)} />
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            {match.summonerSpells.slice(0, 2).map((spell) => (
              <ItemIcon compact key={spell} name={spell} />
            ))}
            {match.runes.slice(0, 2).map((rune) => (
              <ItemIcon bare compact key={rune} name={rune} />
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <p className="whitespace-nowrap text-xl font-black text-white">
            <KdaValue assists={match.assists} deaths={match.deaths} kills={match.kills} />
          </p>
          <p
            className={cn(
              "mt-1 whitespace-nowrap text-xs font-black",
              match.kdaRatio >= 3 ? "text-[#14b8a6]" : "text-[#fb7185]"
            )}
          >
            {match.kdaRatio.toFixed(2)} KDA
          </p>
        </div>

        <div className="min-w-0 text-xs font-semibold text-[#cbd5e1]">
          <p className="whitespace-nowrap">
            <span className="font-black text-white">{match.cs}</span>{" "}
            <span className="text-[#64748b]">CS</span>{" "}
            <span className={isWin ? "text-[#14b8a6]" : "text-[#fb7185]"}>
              ({match.csPerMinute.toFixed(1)})
            </span>
          </p>
          <p className="mt-1 inline-flex items-center gap-1 whitespace-nowrap text-[#94a3b8]">
            <Eye className="h-3.5 w-3.5" />
            {match.visionScore} vision
          </p>
        </div>

        <div className="grid max-w-[120px] grid-cols-4 gap-1">
          {items.map((item, index) => (
            <ItemIcon compact key={`${item}-${index}`} name={item} />
          ))}
        </div>

        <TeamPairs blueTeam={match.blueTeam} redTeam={match.redTeam} region={region} />

        <button
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse match details" : "Expand match details"}
          className={cn(
            "grid h-9 w-9 place-items-center justify-self-end rounded-md border border-[#334155] bg-[#1f2937] text-white transition",
            expanded && "bg-[#263449]"
          )}
          onClick={() => setExpanded((value) => !value)}
          type="button"
        >
          <ChevronDown
            className={cn("h-4 w-4 transition", expanded && "rotate-180")}
          />
        </button>
      </div>

      {expanded ? <MatchDetails match={match} region={region} /> : null}
    </article>
  );
}

function LpDeltaBadge({ lpDelta }: { lpDelta?: number }) {
  if (typeof lpDelta !== "number") {
    return (
      <p className="mt-1 text-[10px] font-black uppercase tracking-[0.08em] text-[#64748b]">
        LP unavailable
      </p>
    );
  }

  return (
    <p
      className={cn(
        "mt-1 inline-flex rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.08em]",
        lpDelta >= 0
          ? "bg-[#0f766e]/35 text-[#5eead4]"
          : "bg-[#991b1b]/40 text-[#fecaca]"
      )}
    >
      {lpDelta >= 0 ? "+" : ""}
      {lpDelta} LP
    </p>
  );
}

function formatQueueLabel(queue: MatchSummary["queue"]) {
  return queue === "Ranked Solo" ? "Ranked Solo/Duo" : queue;
}

function KdaValue({
  assists,
  deaths,
  kills
}: {
  assists: number;
  deaths: number;
  kills: number;
}) {
  return (
    <>
      <span>{kills}</span>
      <span className="px-1.5 text-[#64748b]">/</span>
      <span className="text-[#fb7185]">{deaths}</span>
      <span className="px-1.5 text-[#64748b]">/</span>
      <span>{assists}</span>
    </>
  );
}

function TeamPairs({
  blueTeam,
  region,
  redTeam
}: {
  blueTeam: MatchParticipant[];
  region: Region;
  redTeam: MatchParticipant[];
}) {
  const blueByRole = orderParticipants(blueTeam);
  const redByRole = orderParticipants(redTeam);

  return (
    <div className="grid min-w-0 gap-y-0.5">
      {blueByRole.map((bluePlayer, index) => {
        const redPlayer = redByRole[index];

        return (
          <TeamMatchup
            key={bluePlayer.id}
            leftPlayer={bluePlayer}
            region={region}
            rightPlayer={redPlayer}
          />
        );
      })}
    </div>
  );
}

function TeamMatchup({
  leftPlayer,
  region,
  rightPlayer
}: {
  leftPlayer: MatchParticipant;
  region: Region;
  rightPlayer?: MatchParticipant;
}) {
  const role = getParticipantRole(leftPlayer, 0);

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_24px_16px_24px_minmax(0,1fr)] items-center gap-1.5">
      <SummonerNameLink
        className="truncate text-right text-[11px] font-bold leading-4 text-[#cbd5e1]"
        name={leftPlayer.summonerName}
        region={region}
      >
        {shortName(leftPlayer.summonerName)}
      </SummonerNameLink>
      <ChampionIcon name={leftPlayer.championName} size="xs" />
      <LaneIcon role={role} />
      {rightPlayer ? <ChampionIcon name={rightPlayer.championName} size="xs" /> : <span />}
      {rightPlayer ? (
        <SummonerNameLink
          className="truncate text-[11px] font-bold leading-4 text-[#cbd5e1]"
          name={rightPlayer.summonerName}
          region={region}
        >
          {shortName(rightPlayer.summonerName)}
        </SummonerNameLink>
      ) : (
        <span />
      )}
    </div>
  );
}

function LaneIcon({ role }: { role: LaneRole }) {
  return (
    <Image
      alt=""
      className="opacity-80"
      height={15}
      src={laneRoleIconUrl(role)}
      unoptimized
      width={15}
    />
  );
}

function orderParticipants(participants: MatchParticipant[]) {
  const roleOrder: LaneRole[] = ["top", "jungle", "middle", "bottom", "utility"];
  return participants
    .slice(0, 5)
    .map((participant, index) => ({ participant, role: getParticipantRole(participant, index) }))
    .sort((a, b) => roleOrder.indexOf(a.role) - roleOrder.indexOf(b.role))
    .map(({ participant }) => participant);
}

function getParticipantRole(participant: MatchParticipant, fallbackIndex: number): LaneRole {
  if (participant.role) {
    return participant.role;
  }

  const placement = participant.placement?.toLowerCase();
  const placementRoleMap: Record<string, LaneRole> = {
    top: "top",
    jungle: "jungle",
    mid: "middle",
    middle: "middle",
    bot: "bottom",
    bottom: "bottom",
    support: "utility",
    utility: "utility"
  };

  if (placement && placementRoleMap[placement]) {
    return placementRoleMap[placement];
  }

  const fallbackRoles: LaneRole[] = ["top", "jungle", "middle", "bottom", "utility"];
  return fallbackRoles[fallbackIndex] ?? "middle";
}

function shortName(name: string) {
  return name.length > 10 ? `${name.slice(0, 9)}...` : name;
}

function getMainRole(match: MatchSummary): LaneRole {
  if (match.queue === "ARAM") {
    return "utility";
  }

  const participants = [...match.blueTeam, ...match.redTeam];
  const playedChampion = participants.find(
    (participant) => participant.championName === match.championName
  );

  if (playedChampion?.role) {
    return playedChampion.role;
  }

  const championRoles: Record<string, LaneRole> = {
    Ahri: "middle",
    Jinx: "bottom",
    "Kai'Sa": "bottom",
    Lux: "middle"
  };

  return championRoles[match.championName] ?? "middle";
}
