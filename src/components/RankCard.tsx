import { TrendingUp } from "lucide-react";
import type { RankEntry } from "@/types/lol";
import { cn } from "@/lib/utils";

type RankCardProps = {
  rank: RankEntry;
};

const badgeTone: Record<RankEntry["badgeTone"], string> = {
  emerald: "from-emerald-300 to-cyan-400",
  cyan: "from-cyan-300 to-blue-400",
  violet: "from-violet-300 to-fuchsia-400",
  gold: "from-amber-300 to-yellow-500",
  slate: "from-slate-500 to-slate-300"
};

export function RankCard({ rank }: RankCardProps) {
  return (
    <article className="panel p-5">
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-lg font-black text-surface-950 shadow-glow",
            badgeTone[rank.badgeTone]
          )}
        >
          {rank.tier.slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm text-slate-400">{rank.queue}</p>
          <h3 className="mt-1 truncate text-xl font-semibold text-white">
            {rank.tier} {rank.division}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{rank.lp} LP</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="text-slate-500">Wins</p>
          <p className="mt-1 font-semibold text-emerald-200">{rank.wins}</p>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="text-slate-500">Losses</p>
          <p className="mt-1 font-semibold text-rose-200">{rank.losses}</p>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="text-slate-500">Win rate</p>
          <p className="mt-1 font-semibold text-white">{rank.winRate}%</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {rank.recentForm.map((result, index) => (
            <span
              className={cn(
                "grid h-7 w-7 place-items-center rounded-full text-xs font-bold",
                result === "W"
                  ? "bg-emerald-300/15 text-emerald-200"
                  : "bg-rose-300/15 text-rose-200"
              )}
              key={`${result}-${index}`}
            >
              {result}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-cyan-200">
          <TrendingUp className="h-4 w-4" />
          Recent form
        </div>
      </div>
    </article>
  );
}
