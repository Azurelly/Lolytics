"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { rankedEmblemUrl } from "@/lib/lolAssets";
import { cn } from "@/lib/utils";
import type { RankEntry } from "@/types/lol";

type RankMatrixProps = {
  ranks: RankEntry[];
};

export function RankMatrix({ ranks }: RankMatrixProps) {
  return (
    <section className="overflow-hidden rounded-lg border border-[#26324a] bg-[#111827] shadow-[0_12px_28px_rgba(0,0,0,0.2)]">
      <div className="flex items-center justify-between border-b border-[#26324a] bg-gradient-to-r from-[#132238] to-[#0f1f2f] px-3.5 py-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#14b8a6]">
            Rank Matrix
          </p>
          <h2 className="mt-0.5 text-base font-black text-white">Queues</h2>
        </div>
        <span className="rounded-md bg-[#0f172a] px-2 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#94a3b8]">
          S26
        </span>
      </div>
      <div className="grid gap-2 p-3">
        {ranks.map((rank) => (
          <RankQueueCard key={rank.queue} rank={rank} />
        ))}
      </div>
    </section>
  );
}

function RankQueueCard({ rank }: { rank: RankEntry }) {
  const [expanded, setExpanded] = useState(false);
  const isUnranked = rank.tier === "Unranked" || rank.wins + rank.losses === 0;
  const rankLabel = isUnranked
    ? "Unranked"
    : `${rank.tier} ${rank.division ?? ""}`.trim();
  const lpLabel = isUnranked ? "No LP" : `${rank.lp} LP`;
  const winLoss = isUnranked ? "0W 0L" : `${rank.wins}W ${rank.losses}L`;
  const winRate = isUnranked ? "No WR" : `${rank.winRate}% WR`;
  const emblemUrl = rankedEmblemUrl(rank.tier);

  return (
    <article className="overflow-hidden rounded-md border border-[#252448] bg-[#171633]">
      <button
        className="w-full px-3 py-3 text-left transition hover:bg-[#1b1a3b]"
        onClick={() => setExpanded((value) => !value)}
        type="button"
      >
        <div className="grid grid-cols-[3px_42px_minmax(0,1fr)_auto_24px] items-center gap-3">
          <span className="h-10 rounded-full bg-[#2f73f6]" />
          <div className="relative grid h-10 w-10 shrink-0 place-items-center">
            {emblemUrl ? (
              <Image
                alt={`${rank.tier} rank emblem`}
                className="object-contain"
                fill
                sizes="40px"
                src={emblemUrl}
                unoptimized
              />
            ) : (
              <span className="grid h-10 w-10 place-items-center rounded-md bg-[#0f172a] text-base font-black text-[#94a3b8]">
                U
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-black uppercase tracking-[0.08em] text-[#94a3b8]">
              {formatQueueName(rank.queue)}
            </p>
            <p className="mt-0.5 truncate text-lg font-black leading-tight text-white">
              {rankLabel}
            </p>
            <p className="mt-0.5 text-xs font-bold text-[#cbd5e1]">{lpLabel}</p>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-xs font-bold text-[#cbd5e1]">{winLoss}</p>
            <p className="mt-0.5 text-xs font-black text-[#cbd5e1]">{winRate}</p>
          </div>

          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[#0b1028] text-[#cbd5e1]">
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </span>
        </div>
      </button>

      {expanded ? <RankHistory rank={rank} /> : null}
    </article>
  );
}

function RankHistory({ rank }: { rank: RankEntry }) {
  const hasHistory = Boolean(rank.history?.length);
  const bands = getRankBands(rank);
  const lpDelta = hasHistory ? getHistoryLpDelta(rank) : 0;
  const points = hasHistory ? makeHistoryPointArray(rank) : [];
  const linePath = makeSmoothPath(points);

  return (
    <div className="border-t border-[#070a19] px-4 pb-4 pt-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-base font-medium text-[#cbd5e1]">Last 26 games</p>
        <p className={cn("text-base font-black", lpDelta >= 0 ? "text-[#60a5fa]" : "text-[#fb7185]")}>
          {lpDelta >= 0 ? "+" : ""}
          {lpDelta} LP
        </p>
      </div>

      <div className="relative h-[180px] overflow-hidden rounded-sm bg-[#262332]">
        <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 320 180">
          <rect fill="#262332" height="180" width="320" x="0" y="0" />
          <rect fill="#1f3a4c" height="30" width="320" x="0" y="0" />
          <rect fill="#343747" height="30" width="320" x="0" y="150" />

          {bands.map((band) => (
            <g key={band.label}>
              {band.rule ? (
                <line
                  stroke={band.tone === "teal" ? "#22d3ee" : "#a66d2a"}
                  strokeDasharray="4 4"
                  strokeOpacity={band.tone === "teal" ? 0.95 : 0.78}
                  strokeWidth="1"
                  x1="52"
                  x2="320"
                  y1={band.y}
                  y2={band.y}
                />
              ) : null}
              <text
                dominantBaseline="text-after-edge"
                fill={band.tone === "teal" ? "#22d3ee" : band.tone === "silver" ? "#94a3b8" : "#f59e0b"}
                fontSize="13"
                fontWeight="700"
                x="8"
                y={band.y - 2}
              >
                {band.label}
              </text>
            </g>
          ))}

          {hasHistory ? (
            <path
              d={linePath}
              fill="none"
              stroke="#f59e0b"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.4"
            />
          ) : null}
        </svg>

        {!hasHistory ? (
          <div className="absolute inset-y-0 left-14 right-3 grid place-items-center text-center">
            <div className="rounded-md bg-[#262332] px-3 py-2 shadow-[0_8px_20px_rgba(0,0,0,0.2)]">
              <p className="text-sm font-black text-white">Rank history unavailable</p>
              <p className="mt-1 text-xs font-medium leading-5 text-[#94a3b8]">
                Riot does not provide per-game LP deltas. Save rank snapshots to build this accurately.
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs font-medium text-[#64748b]">
        <span>26 games ago</span>
        <span>Last game</span>
      </div>
    </div>
  );
}

function formatQueueName(queue: RankEntry["queue"]) {
  if (queue === "Ranked Solo/Duo") {
    return "Ranked Solo";
  }

  return queue;
}

function getHistoryLpDelta(rank: RankEntry) {
  const history = rank.history ?? [];

  if (history.length < 2) {
    return 0;
  }

  return rankPosition(history[history.length - 1]) - rankPosition(history[0]);
}

function makeHistoryPointArray(rank: RankEntry) {
  const history = rank.history ?? [];

  if (history.length === 0) {
    return [];
  }

  const values = history.map(rankPosition);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const range = Math.max(1, maxValue - minValue);

  return history.map((entry, index) => {
    const x = history.length === 1 ? 58 : 58 + (index / (history.length - 1)) * 252;
    const normalized = (rankPosition(entry) - minValue) / range;
    const y = 150 - normalized * 112;
    return { x, y };
  });
}

type ChartPoint = {
  x: number;
  y: number;
};

function makeSmoothPath(points: ChartPoint[]) {
  if (points.length === 0) {
    return "";
  }

  if (points.length === 1) {
    return `M ${points[0].x} ${points[0].y}`;
  }

  let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[Math.max(0, index - 1)];
    const current = points[index];
    const next = points[index + 1];
    const nextAfter = points[Math.min(points.length - 1, index + 2)];
    const tension = 0.28;
    const control1 = {
      x: current.x + (next.x - previous.x) * tension,
      y: current.y + (next.y - previous.y) * tension
    };
    const control2 = {
      x: next.x - (nextAfter.x - current.x) * tension,
      y: next.y - (nextAfter.y - current.y) * tension
    };

    path += ` C ${control1.x.toFixed(1)} ${control1.y.toFixed(1)}, ${control2.x.toFixed(1)} ${control2.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }

  return path;
}

function getRankBands(rank: RankEntry) {
  const yPositions = [30, 60, 90, 120, 150, 174];
  const labels = getRankBandLabels(rank);
  return labels.map((label, index) => ({
    label,
    tone: index === 0 ? "teal" : index === labels.length - 1 ? "silver" : "gold",
    rule: index !== labels.length - 1,
    y: yPositions[index]
  }));
}

function getRankBandLabels(rank: RankEntry) {
  if (rank.tier === "Unranked") {
    return ["P4", "G1", "G2", "G3", "G4", "S1"];
  }

  const tierOrder = ["Iron", "Bronze", "Silver", "Gold", "Platinum", "Emerald", "Diamond"];
  const divisionOrder = ["IV", "III", "II", "I"];
  const currentTierIndex = tierOrder.indexOf(rank.tier);
  const currentDivisionIndex = divisionOrder.indexOf(rank.division ?? "I");

  if (currentTierIndex < 0 || currentDivisionIndex < 0) {
    return ["D4", "E1", "E2", "E3", "E4", "P1"];
  }

  const currentPosition = currentTierIndex * 4 + currentDivisionIndex;
  return [1, 0, -1, -2, -3, -4].map((offset) =>
    positionToRankLabel(currentPosition + offset, tierOrder, divisionOrder)
  );
}

function rankPosition(entry: { tier: string; division: string; lp: number }) {
  const tierOrder = ["Iron", "Bronze", "Silver", "Gold", "Platinum", "Emerald", "Diamond", "Master", "Grandmaster", "Challenger"];
  const divisionOrder = ["IV", "III", "II", "I"];
  const tierIndex = Math.max(0, tierOrder.indexOf(entry.tier));
  const divisionIndex = Math.max(0, divisionOrder.indexOf(entry.division));

  return tierIndex * 400 + divisionIndex * 100 + entry.lp;
}

function romanToNumber(roman: string) {
  const map: Record<string, string> = {
    I: "1",
    II: "2",
    III: "3",
    IV: "4"
  };

  return map[roman] ?? "1";
}

function positionToRankLabel(
  position: number,
  tierOrder: string[],
  divisionOrder: string[]
) {
  const clampedPosition = Math.max(0, Math.min(position, tierOrder.length * 4 - 1));
  const tier = tierOrder[Math.floor(clampedPosition / 4)];
  const division = divisionOrder[clampedPosition % 4];
  return `${tier[0]}${romanToNumber(division)}`;
}
