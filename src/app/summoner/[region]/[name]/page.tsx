import { notFound } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { ProfileMatchHistory } from "@/components/ProfileMatchHistory";
import { ProfileSidebar } from "@/components/ProfileSidebar";
import { ProfileHeader } from "@/components/ProfileHeader";
import { getRecentMatches } from "@/services/matchService";
import {
  getChampionStats,
  getSummonerByName,
  getSummonerRanks
} from "@/services/summonerService";
import { isRegion } from "@/types/lol";
import type { Region } from "@/types/lol";

type PageProps = {
  params: Promise<{
    region: string;
    name: string;
  }>;
};

export default async function SummonerPage({ params }: PageProps) {
  const { region: rawRegion, name: rawName } = await params;
  const region = rawRegion.toUpperCase();
  const normalizedRegion = region as Region;
  const name = decodeURIComponent(rawName).trim();

  if (!isRegion(region) || name.length < 2) {
    notFound();
  }

  const profile = await getSummonerByName(normalizedRegion, name);

  if (!profile) {
    return (
      <div className="container-shell flex min-h-[calc(100vh-72px)] items-center justify-center py-16">
        <EmptyState
          title="Summoner not found"
          description="Check the region and summoner name, then try another search."
        />
      </div>
    );
  }

  const [ranks, matches, championStats] = await Promise.all([
    getSummonerRanks(normalizedRegion, profile.puuid),
    getRecentMatches(normalizedRegion, profile.puuid),
    getChampionStats(normalizedRegion, profile.puuid)
  ]);
  const featuredChampion = matches[0]?.championName ?? championStats[0]?.championName;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#080c17]">
      <ProfileHeader
        featuredChampion={featuredChampion}
        primaryRank={ranks[0]}
        profile={profile}
      />

      <div className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[330px_minmax(0,1fr)]">
        <ProfileSidebar
          championStats={championStats}
          matches={matches}
          profile={profile}
          ranks={ranks}
        />
        <ProfileMatchHistory matches={matches} region={normalizedRegion} />
      </div>
    </div>
  );
}
