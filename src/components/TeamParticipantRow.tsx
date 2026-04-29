import { ChampionIcon } from "@/components/ChampionIcon";
import { ItemIcon } from "@/components/ItemIcon";
import { SummonerNameLink } from "@/components/SummonerNameLink";
import { cn, formatKda, formatNumber } from "@/lib/utils";
import type { MatchParticipant, Region } from "@/types/lol";

type TeamParticipantRowProps = {
  participant: MatchParticipant;
  maxDamage: number;
  region: Region;
  won: boolean;
};

export function TeamParticipantRow({
  participant,
  maxDamage,
  region,
  won
}: TeamParticipantRowProps) {
  const csPerMinute = participant.csPerMinute ?? participant.cs / 30;
  const csDiffAt10 = participant.csDiffAt10 ?? 0;
  const killParticipation = participant.killParticipation ?? 45;
  const visionScore = participant.visionScore ?? 10;
  const controlWards = participant.controlWards ?? 0;
  const wardsKilled = participant.wardsKilled ?? 0;
  const damagePercent = Math.max(8, Math.round((participant.damage / maxDamage) * 100));
  const spells = participant.summonerSpells ?? ["Flash", "Teleport"];
  const runes = participant.runes ?? ["Precision", "Sorcery"];

  return (
    <div className="grid gap-2 border-t border-[#26324a] px-3 py-2.5 text-xs first:border-t-0 even:bg-[#0f172a] xl:grid-cols-[minmax(185px,1.5fr)_72px_96px_78px_92px_minmax(112px,0.9fr)] xl:items-center">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative shrink-0">
          <ChampionIcon name={participant.championName} size="sm" />
          <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-md border border-[#111827] bg-[#f59e0b] text-[10px] font-black text-[#1f1300]">
            {participant.level ?? 18}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-0.5">
          {[...spells, ...runes].slice(0, 4).map((asset) => (
            <ItemIcon compact key={asset} name={asset} />
          ))}
        </div>
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-2">
            <SummonerNameLink
              className="truncate font-black text-[#fbbf24]"
              name={participant.summonerName}
              region={region}
            >
              {participant.summonerName}
            </SummonerNameLink>
            {participant.isMvp ? (
              <span className="rounded-md bg-[#0f766e] px-1.5 py-0.5 text-[10px] font-black text-[#ccfbf1]">
                MVP
              </span>
            ) : null}
            {participant.isAce ? (
              <span className="rounded-md bg-[#991b1b] px-1.5 py-0.5 text-[10px] font-black text-[#fecaca]">
                ACE
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 truncate text-[11px] font-bold text-[#94a3b8]">
            {participant.rank} - {participant.placement ?? "5th"}
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <p className="whitespace-nowrap text-base font-black text-white">
          {formatKda(participant.kills, participant.deaths, participant.assists)}
        </p>
        <p
          className={cn(
            "mt-0.5 text-[11px] font-bold",
            participant.deaths <= 3 ? "text-[#14b8a6]" : "text-[#fb7185]"
          )}
        >
          {((participant.kills + participant.assists) / Math.max(1, participant.deaths)).toFixed(1)}{" "}
          KDA
        </p>
      </div>

      <div className="min-w-0">
        <p className="whitespace-nowrap text-base font-black text-white">
          {participant.cs}{" "}
          <span className={won ? "text-[#14b8a6]" : "text-[#fb7185]"}>
            ({csPerMinute.toFixed(1)})
          </span>{" "}
          CS
        </p>
        <p
          className={cn(
            "mt-0.5 text-[11px] font-bold",
            csDiffAt10 >= 0 ? "text-[#14b8a6]" : "text-[#fb7185]"
          )}
        >
          {csDiffAt10 >= 0 ? "+" : ""}
          {csDiffAt10.toFixed(1)} @ 10m
        </p>
      </div>

      <div className="min-w-0">
        <p
          className={cn(
            "whitespace-nowrap text-base font-black",
            killParticipation >= 60 ? "text-[#14b8a6]" : "text-[#fb7185]"
          )}
        >
          {killParticipation}% KP
        </p>
        <p className="mt-0.5 text-[11px] font-bold text-[#94a3b8]">
          {visionScore} ({controlWards}) / {wardsKilled}
        </p>
      </div>

      <div className="min-w-0">
        <p className="text-base font-black text-white">
          {formatNumber(participant.damage)}
        </p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#1f2937]">
          <div
            className={cn(
              "h-full rounded-full",
              won ? "bg-gradient-to-r from-[#14b8a6] to-[#2563eb]" : "bg-gradient-to-r from-[#f43f5e] to-[#991b1b]"
            )}
            style={{ width: `${damagePercent}%` }}
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-wrap gap-1 xl:justify-end">
        {participant.items.slice(0, 7).map((item) => (
          <ItemIcon compact key={item} name={item} />
        ))}
      </div>
    </div>
  );
}
