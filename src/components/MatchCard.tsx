"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, Eye } from "lucide-react";
import { ChampionIcon } from "@/components/ChampionIcon";
import { ItemIcon } from "@/components/ItemIcon";
import { MatchDetails } from "@/components/MatchDetails";
import { SummonerNameLink } from "@/components/SummonerNameLink";
import { laneRoleIconUrl, type LaneRole } from "@/lib/lolAssets";
import { cn } from "@/lib/utils";
import type { MatchParticipant, MatchSummary, Region } from "@/types/lol";

type MatchCardProps = {
  match: MatchSummary;
  region?: Region;
};

const laneRoles: LaneRole[] = ["top", "jungle", "middle", "bottom", "utility"];

export function MatchCard({ match, region = "NA" }: MatchCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isWin = match.result === "Victory";
  const achievements = match.achievements ?? ["Damage Threat", "Clean Fights"];
  const csDiff = match.csDiffAt10 ?? 0;
  const displayedItems =
    match.items.length >= 7 ? match.items.slice(0, 7) : [...match.items, "Oracle"];
  const playerRole = getMainRole(match);

  return (
    <article
      className={cn(
        "overflow-hidden rounded-lg border shadow-card transition duration-200 hover:-translate-y-0.5",
        isWin
          ? "border-[#435a7c] bg-[#394b62]"
          : "border-[#6f436d] bg-[#6d4168]"
      )}
    >
      <button
        className={cn(
          "w-full text-left",
          isWin ? "bg-[#394b62]" : "bg-[#6d4168]"
        )}
        onClick={() => setExpanded((value) => !value)}
        type="button"
      >
        <div className="flex h-9 items-center justify-between gap-4 border-b border-white/10 px-4">
          <div className="flex min-w-0 items-center gap-2 text-sm sm:text-base">
            <span className="shrink-0 font-black uppercase tracking-wide text-white">
              {match.queue}
            </span>
            <span className="truncate font-semibold text-[#b8b6db]">
              {match.timeAgo}
              {" "}
              <span aria-hidden="true">·</span>
              {" "}
              {match.duration}
              {" "}
              <span aria-hidden="true">·</span>
              {" "}
              {match.patch ?? "P16.9"}
            </span>
          </div>
          <span className="shrink-0 text-sm font-black text-amber-300 sm:text-base">
            Match Details
          </span>
        </div>

        <div className="relative hidden h-[154px] px-4 xl:block">
          <div className="absolute left-4 top-6 flex items-center gap-3">
            <ChampionLoadout
              championName={match.championName}
              isWin={isWin}
              role={playerRole}
              tone={match.championTone}
            />
            <SpellRuneGrid runes={match.runes} spells={match.summonerSpells} />
          </div>

          <div className="absolute left-[278px] top-[52px]">
            <SummaryStat
              label={
                <span className={match.kdaRatio >= 3 ? "text-cyan-200" : "text-fuchsia-300"}>
                  {match.kdaRatio.toFixed(1)} KDA
                </span>
              }
              value={
                <KdaValue
                  assists={match.assists}
                  deaths={match.deaths}
                  kills={match.kills}
                />
              }
            />
          </div>

          <div className="absolute left-[410px] top-[52px]">
            <SummaryStat
              label={
                <span>
                  <span className={csDiff >= 0 ? "text-cyan-200" : "text-fuchsia-300"}>
                    {csDiff >= 0 ? "+" : ""}
                    {csDiff.toFixed(1)}
                  </span>{" "}
                  @ 10m
                </span>
              }
              value={
                <>
                  {match.cs}{" "}
                  <span className={isWin ? "text-cyan-200" : "text-fuchsia-300"}>
                    ({match.csPerMinute.toFixed(1)})
                  </span>{" "}
                  CS
                </>
              }
            />
          </div>

          <div className="absolute left-[575px] top-[52px]">
            <SummaryStat
              label={
                <span className="inline-flex items-center gap-1">
                  {match.visionScore} ({match.controlWards ?? 0}) /{" "}
                  {match.wardsKilled ?? 0}
                  <Eye className="h-4 w-4 text-[#b8b6db]" />
                </span>
              }
              value={
                <span className={isWin ? "text-cyan-200" : "text-fuchsia-300"}>
                  {match.killParticipation}% KP
                </span>
              }
            />
          </div>

          <div className="absolute right-[326px] top-[47px] grid w-[154px] grid-cols-4 gap-1.5">
            {displayedItems.map((item) => (
              <ItemIcon compact key={item} name={item} />
            ))}
          </div>

          <div className="absolute right-11 top-[22px] w-[270px]">
            <TeamDuoList blueTeam={match.blueTeam} redTeam={match.redTeam} region={region} />
          </div>

          <ChevronDown
            className={cn(
              "absolute right-3 top-[64px] h-6 w-6 text-amber-300 transition",
              expanded && "rotate-180"
            )}
          />

          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            {achievements.map((achievement) => (
              <span
                className="rounded bg-[#100b2b] px-3 py-1.5 text-sm font-black text-slate-100"
                key={achievement}
              >
                {achievement}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5 px-5 py-5 xl:hidden">
          <div className="flex items-center gap-4">
            <ChampionLoadout
              championName={match.championName}
              isWin={isWin}
              role={playerRole}
              tone={match.championTone}
            />
            <SpellRuneGrid runes={match.runes} spells={match.summonerSpells} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <SummaryStat
              label={`${match.kdaRatio.toFixed(1)} KDA`}
              value={
                <KdaValue
                  assists={match.assists}
                  deaths={match.deaths}
                  kills={match.kills}
                />
              }
            />
            <SummaryStat
              label={`${csDiff >= 0 ? "+" : ""}${csDiff.toFixed(1)} @ 10m`}
              value={`${match.cs} (${match.csPerMinute.toFixed(1)}) CS`}
            />
            <SummaryStat
              label={`${match.visionScore} (${match.controlWards ?? 0}) / ${
                match.wardsKilled ?? 0
              }`}
              value={`${match.killParticipation}% KP`}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {displayedItems.map((item) => (
              <ItemIcon compact key={item} name={item} />
            ))}
          </div>
          <TeamDuoList blueTeam={match.blueTeam} redTeam={match.redTeam} region={region} />
          <div className="flex flex-wrap gap-2">
            {achievements.map((achievement) => (
              <span
                className="rounded bg-[#100b2b] px-3 py-1.5 text-sm font-black text-slate-100"
                key={achievement}
              >
                {achievement}
              </span>
            ))}
          </div>
        </div>
      </button>

      {expanded ? <MatchDetails match={match} region={region} /> : null}
    </article>
  );
}

function ChampionLoadout({
  championName,
  isWin,
  role,
  tone
}: {
  championName: string;
  isWin: boolean;
  role: LaneRole;
  tone: string;
}) {
  return (
    <div className="relative shrink-0">
      <div
        className={cn(
          "rounded-full p-1",
          isWin ? "bg-[#24d2bd]" : "bg-[#ef4da6]"
        )}
      >
        <ChampionIcon name={championName} size="lg" tone={tone} />
      </div>
      <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border-2 border-[#2b1f50] bg-[#100b2b]">
        <LaneIcon role={role} />
      </span>
    </div>
  );
}

function SpellRuneGrid({
  runes,
  spells
}: {
  runes: string[];
  spells: string[];
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {spells.map((spell) => (
        <ItemIcon compact key={spell} name={spell} />
      ))}
      {runes.map((rune) => (
        <ItemIcon bare compact key={rune} name={rune} />
      ))}
    </div>
  );
}

function SummaryStat({
  label,
  value
}: {
  label: ReactNode;
  value: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="whitespace-nowrap text-lg font-black leading-tight text-white">
        {value}
      </p>
      <p className="mt-1 whitespace-nowrap text-sm font-black text-[#c6c8e8]">
        {label}
      </p>
    </div>
  );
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
      <span className="text-white">{kills}</span>
      <span className="px-1.5 text-[#aab0d4]">/</span>
      <span className="text-[#ff4b93]">{deaths}</span>
      <span className="px-1.5 text-[#aab0d4]">/</span>
      <span className="text-white">{assists}</span>
    </>
  );
}

function TeamDuoList({
  blueTeam,
  region,
  redTeam
}: {
  blueTeam: MatchParticipant[];
  region: Region;
  redTeam: MatchParticipant[];
}) {
  return (
    <div className="grid min-w-0 gap-0">
      {blueTeam.slice(0, 5).map((bluePlayer, index) => {
        const redPlayer = redTeam[index];
        const role = laneRoles[index] ?? "utility";

        return (
          <div
            className="grid h-[22px] min-w-0 grid-cols-[minmax(0,1fr)_24px_18px_24px_minmax(0,1fr)] items-center gap-1.5"
            key={bluePlayer.id}
          >
            <SummonerNameLink
              className="truncate text-sm font-medium leading-none text-[#c9caf3]"
              name={bluePlayer.summonerName}
              region={region}
            >
              {bluePlayer.summonerName}
            </SummonerNameLink>
            <ChampionIcon name={bluePlayer.championName} size="xs" />
            <LaneIcon role={role} />
            {redPlayer ? <ChampionIcon name={redPlayer.championName} size="xs" /> : null}
            {redPlayer ? (
              <SummonerNameLink
                className="truncate text-sm font-medium leading-none text-[#c9caf3]"
                name={redPlayer.summonerName}
                region={region}
              >
              {redPlayer?.summonerName}
              </SummonerNameLink>
            ) : (
              <span />
            )}
          </div>
        );
      })}
    </div>
  );
}

function LaneIcon({ role }: { role: LaneRole }) {
  return (
    <Image
      alt=""
      className="mx-auto opacity-70"
      height={16}
      src={laneRoleIconUrl(role)}
      unoptimized
      width={16}
    />
  );
}

function getMainRole(match: MatchSummary): LaneRole {
  if (match.queue === "ARAM") {
    return "utility";
  }

  const championRoles: Record<string, LaneRole> = {
    Ahri: "middle",
    Jinx: "bottom",
    "Kai'Sa": "bottom",
    LeeSin: "jungle",
    Lux: "middle"
  };

  return championRoles[match.championName] ?? "middle";
}
