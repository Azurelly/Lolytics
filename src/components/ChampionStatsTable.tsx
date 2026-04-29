import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import { ChampionIcon } from "@/components/ChampionIcon";
import { formatNumber } from "@/lib/utils";
import type { ChampionStats } from "@/types/lol";

type ChampionStatsTableProps = {
  stats: ChampionStats[];
};

export function ChampionStatsTable({ stats }: ChampionStatsTableProps) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-[760px] text-left text-sm xl:min-w-full">
          <thead className="border-b border-white/10 bg-white/[0.035] text-xs uppercase tracking-[0.14em] text-slate-500">
            <tr>
              <th className="px-4 py-4 font-semibold">Champion</th>
              <th className="px-4 py-4 font-semibold">Games</th>
              <th className="px-4 py-4 font-semibold">Win Rate</th>
              <th className="px-4 py-4 font-semibold">KDA</th>
              <th className="px-4 py-4 font-semibold">CS/min</th>
              <th className="px-4 py-4 font-semibold">Damage</th>
              <th className="px-4 py-4 font-semibold">Vision</th>
              <th className="px-4 py-4 font-semibold">Trend</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((stat) => (
              <tr
                className="border-b border-white/10 last:border-b-0 hover:bg-white/[0.035]"
                key={stat.championName}
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <ChampionIcon name={stat.championName} size="sm" />
                    <span className="font-medium text-white">
                      {stat.championName}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-300">{stat.games}</td>
                <td className="px-4 py-4 font-semibold text-emerald-200">
                  {stat.winRate}%
                </td>
                <td className="px-4 py-4 text-slate-300">
                  {stat.averageKda.toFixed(1)}
                </td>
                <td className="px-4 py-4 text-slate-300">
                  {stat.averageCsPerMinute.toFixed(1)}
                </td>
                <td className="px-4 py-4 text-slate-300">
                  {formatNumber(stat.averageDamage)}
                </td>
                <td className="px-4 py-4 text-slate-300">
                  {stat.averageVision}
                </td>
                <td className="px-4 py-4">
                  <Trend trend={stat.trend} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Trend({ trend }: { trend: ChampionStats["trend"] }) {
  if (trend === "up") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-300/12 px-2.5 py-1 text-xs font-semibold text-emerald-200">
        <ArrowUp className="h-3.5 w-3.5" />
        Up
      </span>
    );
  }

  if (trend === "down") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-300/12 px-2.5 py-1 text-xs font-semibold text-rose-200">
        <ArrowDown className="h-3.5 w-3.5" />
        Down
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-300/10 px-2.5 py-1 text-xs font-semibold text-slate-300">
      <ArrowRight className="h-3.5 w-3.5" />
      Stable
    </span>
  );
}
