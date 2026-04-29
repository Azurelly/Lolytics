import { ChampionIcon } from "@/components/ChampionIcon";
import { RankMatrix } from "@/components/RankMatrix";
import { SummonerNameLink } from "@/components/SummonerNameLink";
import { cn } from "@/lib/utils";
import type { ChampionStats, MatchSummary, RankEntry, SummonerProfile } from "@/types/lol";

type ProfileSidebarProps = {
  championStats: ChampionStats[];
  matches: MatchSummary[];
  profile: SummonerProfile;
  ranks: RankEntry[];
};

export function ProfileSidebar({
  championStats,
  matches,
  profile,
  ranks
}: ProfileSidebarProps) {
  const recentlyPlayedWith = getRecentlyPlayedWith(matches, profile.name);

  return (
    <aside className="space-y-4">
      <RankMatrix ranks={ranks.filter((rank) => rank.queue !== "Normal / Draft")} />

      <SidebarPanel
        action="All Ranked"
        id="champions"
        kicker="Champion Lab"
        title="Comfort picks"
      >
        {championStats.length > 0 ? (
          <div className="grid gap-2 p-4">
            {championStats.slice(0, 5).map((stat) => (
              <div
                className="grid grid-cols-[minmax(0,1fr)_52px_58px] items-center gap-3 rounded-lg bg-[#0f172a] px-3 py-3 text-xs"
                key={stat.championName}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <ChampionIcon name={stat.championName} size="xs" />
                  <div className="min-w-0">
                    <p className="truncate font-black text-white">{stat.championName}</p>
                    <p className="text-[#64748b]">{stat.games} games</p>
                  </div>
                </div>
                <span className="font-bold text-[#cbd5e1]">{stat.averageKda.toFixed(1)}</span>
                <span
                  className={cn(
                    "text-right font-black",
                    stat.winRate >= 55 ? "text-[#34d399]" : "text-[#fb7185]"
                  )}
                >
                  {stat.winRate}%
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid min-h-24 place-items-center px-4 text-sm font-medium text-[#cbd5e1]">
            No ranked champion data yet.
          </div>
        )}
      </SidebarPanel>

      <SidebarPanel action="Last 11 games" kicker="Synergy" title="Duo traces">
        <div className="grid grid-cols-[minmax(0,1fr)_48px_54px_58px] border-y border-[#26324a] bg-[#0f172a] px-4 py-2 text-[11px] font-bold text-[#94a3b8]">
          <span>Summoner</span>
          <span className="text-center">Games</span>
          <span className="text-center">W-L</span>
          <span className="text-right">WR</span>
        </div>
        <div className="divide-y divide-[#26324a]">
          {recentlyPlayedWith.map((player) => (
            <div
              className="grid grid-cols-[minmax(0,1fr)_48px_54px_58px] items-center px-4 py-2.5 text-xs transition hover:bg-[#151f32]"
              key={player.name}
            >
              <div className="flex min-w-0 items-center gap-2">
                <ChampionIcon name={player.championName} size="xxs" />
                <SummonerNameLink
                  className="truncate font-black text-white"
                  name={player.fullName}
                  region={profile.region}
                >
                  {player.name}
                </SummonerNameLink>
              </div>
              <span className="text-center font-bold text-[#cbd5e1]">{player.played}</span>
              <span className="text-center font-bold text-[#cbd5e1]">
                {player.wins}-{player.losses}
              </span>
              <span className="text-right font-bold text-[#14b8a6]">{player.winRate}%</span>
            </div>
          ))}
        </div>
      </SidebarPanel>
    </aside>
  );
}

function SidebarPanel({
  action,
  children,
  id,
  kicker,
  title
}: {
  action?: string;
  children: React.ReactNode;
  id?: string;
  kicker: string;
  title: string;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#26324a] bg-[#111827] shadow-[0_16px_36px_rgba(0,0,0,0.2)]" id={id}>
      <header className="flex items-end justify-between gap-4 bg-gradient-to-r from-[#132238] to-[#0f1f2f] px-4 py-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#14b8a6]">
            {kicker}
          </p>
          <h2 className="mt-1 text-lg font-black text-white">{title}</h2>
        </div>
        {action ? <span className="text-xs font-bold text-[#94a3b8]">{action}</span> : null}
      </header>
      {children}
    </section>
  );
}

function getRecentlyPlayedWith(matches: MatchSummary[], profileName: string) {
  const profileBaseName = profileName.split("#")[0]?.toLowerCase() ?? profileName.toLowerCase();
  const playerMap = new Map<
    string,
    {
      championName: string;
      losses: number;
      name: string;
      fullName: string;
      played: number;
      wins: number;
      winRate: number;
    }
  >();

  for (const match of matches) {
    const participants = [...match.blueTeam, ...match.redTeam];

    for (const participant of participants) {
      const participantBaseName =
        participant.summonerName.split("#")[0]?.toLowerCase() ?? participant.summonerName.toLowerCase();

      if (participantBaseName === profileBaseName) {
        continue;
      }

      const record = playerMap.get(participant.summonerName) ?? {
        championName: participant.championName,
        fullName: participant.summonerName,
        losses: 0,
        name: participant.summonerName,
        played: 0,
        wins: 0,
        winRate: 0
      };

      record.played += 1;

      if (match.result === "Victory") {
        record.wins += 1;
      } else {
        record.losses += 1;
      }

      record.winRate = Math.round((record.wins / record.played) * 100);
      playerMap.set(participant.summonerName, record);
    }
  }

  return Array.from(playerMap.values())
    .sort((a, b) => b.played - a.played || b.winRate - a.winRate)
    .slice(0, 9)
    .map((player) => ({
      ...player,
      fullName: player.fullName,
      name: player.name.length > 14 ? `${player.name.slice(0, 12)}...` : player.name,
      winRate: Number.isFinite(player.winRate) ? player.winRate : 0
    }));
}
