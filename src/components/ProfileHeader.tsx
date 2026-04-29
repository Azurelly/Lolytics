import Image from "next/image";
import { Activity, Clock, MapPin, Shield } from "lucide-react";
import { UpdateButton } from "@/components/UpdateButton";
import { championSplashUrl, profileIconUrl, rankedEmblemUrl } from "@/lib/lolAssets";
import type { RankEntry, SummonerProfile } from "@/types/lol";

type ProfileHeaderProps = {
  profile: SummonerProfile;
  primaryRank: RankEntry;
  featuredChampion?: string;
};

export function ProfileHeader({
  profile,
  primaryRank,
  featuredChampion = "Kindred"
}: ProfileHeaderProps) {
  const rankLabel =
    primaryRank.tier === "Unranked"
      ? "Unranked"
      : `${primaryRank.tier} ${primaryRank.division ?? ""}`.trim();
  const isUnranked = primaryRank.tier === "Unranked";

  return (
    <section className="border-b border-[#26324a] bg-[#080c17]">
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6">
        <div className="overflow-hidden rounded-xl border border-[#26324a] bg-[#111827] shadow-[0_16px_40px_rgba(0,0,0,0.26)]">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="min-w-0 bg-gradient-to-br from-[#111827] via-[#132238] to-[#0f172a] p-4 sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative shrink-0">
                    <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-[#334155] bg-[#1f2937]">
                      <Image
                        alt=""
                        className="object-cover"
                        fill
                        sizes="80px"
                        src={profileIconUrl(profile.profileIconId)}
                        unoptimized
                      />
                    </div>
                    <span className="absolute -bottom-2 left-1/2 rounded-md bg-[#f59e0b] px-2.5 py-0.5 text-xs font-black text-[#1f1300] -translate-x-1/2">
                      {profile.level}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em]">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0f766e] px-2.5 py-1 text-[#ccfbf1]">
                        <MapPin className="h-3.5 w-3.5" />
                        {profile.region}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1f2937] px-2.5 py-1 text-[#cbd5e1]">
                        <Clock className="h-3.5 w-3.5" />
                        {profile.lastUpdated}
                      </span>
                    </div>

                    <div className="mt-2 flex min-w-0 items-center gap-2">
                      <h1 className="truncate text-3xl font-black tracking-tight text-white sm:text-4xl">
                        {profile.name}
                      </h1>
                      <Shield className="h-5 w-5 shrink-0 text-[#f59e0b]" />
                    </div>

                    <p className="mt-1 text-sm font-semibold text-[#94a3b8]">
                      Live-ready ranked profile and match stream
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <UpdateButton />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <RankHeaderMetric
                  detail={
                    isUnranked
                      ? "No Solo/Duo placements"
                      : `${primaryRank.wins}W ${primaryRank.losses}L`
                  }
                  rank={primaryRank}
                  rankLabel={rankLabel}
                />
                <HeaderMetric
                  detail={isUnranked ? "No ranked sample" : "Ranked snapshot"}
                  label="Win Rate"
                  value={isUnranked ? "N/A" : `${primaryRank.winRate}%`}
                />
                <HeaderMetric
                  detail={isUnranked ? "No recent ranked games" : "Last five"}
                  label="Recent Form"
                  value={isUnranked ? "N/A" : primaryRank.recentForm.join(" ")}
                />
              </div>
            </div>

            <div
              className="hidden border-l border-[#26324a] lg:block"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(15,23,42,0.16), rgba(15,23,42,0.9)), url(${championSplashUrl(
                  featuredChampion
                )})`,
                backgroundPosition: "center",
                backgroundSize: "cover"
              }}
            >
              <div className="flex h-full min-h-[190px] items-end p-4">
                <div className="rounded-lg bg-[#0f172a] px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.28)]">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#14b8a6]">
                    Spotlight
                  </p>
                  <p className="text-sm font-black text-white">{featuredChampion}</p>
                </div>
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2 border-t border-[#26324a] bg-[#0f172a] px-4 py-3 text-sm font-bold">
            <a className="rounded-lg bg-[#14b8a6] px-4 py-2 text-[#06121f]" href="#overview">
              Overview
            </a>
            <a className="rounded-lg bg-[#1f2937] px-4 py-2 text-[#cbd5e1] transition hover:bg-[#263449] hover:text-white" href="#matches">
              Match Stream
            </a>
            <a className="rounded-lg bg-[#1f2937] px-4 py-2 text-[#cbd5e1] transition hover:bg-[#263449] hover:text-white" href="#champions">
              Champion Lab
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}

function RankHeaderMetric({
  detail,
  rank,
  rankLabel
}: {
  detail: string;
  rank: RankEntry;
  rankLabel: string;
}) {
  const emblemUrl = rankedEmblemUrl(rank.tier);

  return (
    <div className="flex items-center gap-3 rounded-lg border border-[#26324a] bg-[#0f172a] px-4 py-3">
      <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#132238] to-[#111827]">
        {emblemUrl ? (
          <Image
            alt={`${rank.tier} rank emblem`}
            className="object-contain p-1"
            fill
            sizes="56px"
            src={emblemUrl}
            unoptimized
          />
        ) : (
          <span className="text-xl font-black text-[#94a3b8]">U</span>
        )}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#94a3b8]">
          {rank.queue}
        </p>
        <p className="mt-1 truncate text-xl font-black text-white">
          {rankLabel}
          {rank.tier !== "Unranked" ? (
            <span className="text-[#f59e0b]"> - {rank.lp} LP</span>
          ) : null}
        </p>
        <p className="mt-0.5 text-xs font-medium text-[#64748b]">{detail}</p>
      </div>
    </div>
  );
}

function HeaderMetric({
  detail,
  label,
  value
}: {
  detail: string;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-[#26324a] bg-[#0f172a] px-4 py-3">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#94a3b8]">
        <Activity className="h-3.5 w-3.5 text-[#14b8a6]" />
        {label}
      </div>
      <p className="mt-1 text-xl font-black text-white">{value}</p>
      <p className="mt-0.5 text-xs font-medium text-[#64748b]">{detail}</p>
    </div>
  );
}
