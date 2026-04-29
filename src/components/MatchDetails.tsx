import { BarChart3, Crown, Eye, Shield, Swords, TowerControl } from "lucide-react";
import { TeamParticipantRow } from "@/components/TeamParticipantRow";
import { cn, formatNumber } from "@/lib/utils";
import type { MatchParticipant, MatchSummary, Region, TeamObjectives } from "@/types/lol";

type MatchDetailsProps = {
  match: MatchSummary;
  region: Region;
};

export function MatchDetails({ match, region }: MatchDetailsProps) {
  const allParticipants = [...match.blueTeam, ...match.redTeam];
  const maxDamage = Math.max(...allParticipants.map((player) => player.damage));
  const playerTeam = match.result === "Victory" ? "blue" : "red";

  return (
    <div className="border-t border-[#26324a] bg-[#0f172a]">
      <div className="p-3 sm:p-4">
        <div className="mb-3 flex flex-col gap-3 rounded-lg border border-[#26324a] bg-[#111827] p-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#14b8a6]">
              Game Achievements
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {(match.achievements ?? ["Damage Threat", "Vision Lead"]).map(
                (achievement, index) => (
                  <Achievement key={achievement} index={index} label={achievement} />
                )
              )}
            </div>
          </div>

          <button
            className="focus-ring inline-flex h-10 items-center justify-center rounded-md bg-[#2563eb] px-5 text-xs font-black text-white transition hover:bg-[#3b82f6]"
            type="button"
          >
            Open Post Game
          </button>
        </div>

        <div className="space-y-3">
          <TeamSection
            match={match}
            maxDamage={maxDamage}
            objectives={match.objectives.blue}
            participants={match.blueTeam}
            region={region}
            team="blue"
            won={playerTeam === "blue" ? match.result === "Victory" : match.result === "Defeat"}
          />
          <TeamSection
            match={match}
            maxDamage={maxDamage}
            objectives={match.objectives.red}
            participants={match.redTeam}
            region={region}
            team="red"
            won={playerTeam === "red" ? match.result === "Victory" : match.result === "Defeat"}
          />
        </div>
      </div>
    </div>
  );
}

function Achievement({ index, label }: { index: number; label: string }) {
  const icons = [Crown, Swords, Eye];
  const Icon = icons[index % icons.length];

  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 place-items-center rounded-md bg-[#0f766e] text-[#ccfbf1]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-xs font-bold text-[#e2e8f0]">{label}</span>
    </div>
  );
}

function TeamSection({
  match,
  participants,
  objectives,
  team,
  won,
  maxDamage,
  region
}: {
  match: MatchSummary;
  participants: MatchParticipant[];
  objectives: TeamObjectives;
  team: "blue" | "red";
  won: boolean;
  maxDamage: number;
  region: Region;
}) {
  const teamDamage = participants.reduce((total, player) => total + player.damage, 0);
  const teamKills = participants.reduce((total, player) => total + player.kills, 0);
  const teamDeaths = participants.reduce((total, player) => total + player.deaths, 0);
  const teamAssists = participants.reduce((total, player) => total + player.assists, 0);
  const tone = team === "blue" ? "text-[#14b8a6]" : "text-[#f59e0b]";
  const tier = team === "blue" ? "G 2" : "E 4";

  return (
    <section className="overflow-hidden rounded-lg border border-[#26324a] bg-[#111827]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[#26324a] bg-gradient-to-r from-[#132238] to-[#0f1f2f] px-3 py-2.5">
        <h3 className="text-xs font-black uppercase tracking-wide text-white">
          {team} team
        </h3>
        <span
          className={cn(
            "rounded-md px-2.5 py-0.5 text-[11px] font-black uppercase",
            won ? "bg-[#0f766e] text-[#ccfbf1]" : "bg-[#991b1b] text-[#fecaca]"
          )}
        >
          {won ? "Won" : "Lost"}
        </span>
        <span className="text-xs font-medium text-[#cbd5e1]">
          Tier average - <span className={cn("font-black", tone)}>{tier}</span>
        </span>
        <span className="text-xs font-bold text-white">
          {teamKills} / {teamDeaths} / {teamAssists}
        </span>
        <ObjectiveInline icon={BarChart3} value={formatNumber(teamDamage)} />
        <ObjectiveInline icon={Shield} value={objectives.dragons} />
        <ObjectiveInline icon={Swords} value={objectives.barons} />
        <ObjectiveInline icon={TowerControl} value={objectives.towers} />
        <span className="text-sm font-bold text-[#cbd5e1]">
          Gold {match.goldDifference >= 0 ? "+" : ""}
          {formatNumber(team === "blue" ? match.goldDifference : -match.goldDifference)}
        </span>
      </div>

      <div>
        {participants.map((participant) => (
          <TeamParticipantRow
            key={participant.id}
            maxDamage={maxDamage}
            participant={participant}
            region={region}
            won={won}
          />
        ))}
      </div>
    </section>
  );
}

function ObjectiveInline({
  icon: Icon,
  value
}: {
  icon: typeof BarChart3;
  value: string | number;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
      <Icon className="h-3.5 w-3.5 text-[#94a3b8]" />
      {value}
    </span>
  );
}
