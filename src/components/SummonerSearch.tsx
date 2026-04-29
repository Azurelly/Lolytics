"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { RegionSelector } from "@/components/RegionSelector";
import type { Region } from "@/types/lol";
import { cn } from "@/lib/utils";

type SummonerSearchProps = {
  size?: "hero" | "compact";
  initialRegion?: Region;
  initialName?: string;
};

export function SummonerSearch({
  size = "compact",
  initialRegion = "NA",
  initialName = ""
}: SummonerSearchProps) {
  const router = useRouter();
  const [region, setRegion] = useState<Region>(initialRegion);
  const [name, setName] = useState(initialName);
  const isHero = size === "hero";

  const canSearch = useMemo(() => name.trim().length >= 2, [name]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();

    if (cleanName.length < 2) {
      return;
    }

    router.push(`/summoner/${region.toLowerCase()}/${encodeURIComponent(cleanName)}`);
  }

  return (
    <form
      className={cn(
        "flex w-full flex-col gap-3 rounded-xl border border-[#26324a] bg-[#111827] p-2 shadow-card md:flex-row",
        isHero ? "md:p-3" : "md:rounded-lg md:p-1.5"
      )}
      onSubmit={onSubmit}
    >
      <div
        className={cn(
          "flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-[#334155] bg-[#0f172a] px-4",
          isHero ? "h-14" : "h-11"
        )}
      >
        <Search className="h-5 w-5 shrink-0 text-[#14b8a6]" />
        <input
          aria-label="Riot ID"
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500 sm:text-base"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={
            isHero ? "Search Riot ID, e.g. Faker#KR1" : "Search Riot ID"
          }
        />
      </div>

      <div className="flex gap-3">
        <RegionSelector
          compact={!isHero}
          value={region}
          onChange={setRegion}
        />
        <button
          className={cn(
            "focus-ring inline-flex items-center justify-center rounded-lg bg-[#14b8a6] font-semibold text-[#06121f] transition hover:bg-[#2dd4bf] disabled:cursor-not-allowed disabled:opacity-50",
            isHero ? "h-14 px-7 text-base" : "h-11 px-5 text-sm"
          )}
          disabled={!canSearch}
          type="submit"
        >
          Search
        </button>
      </div>
    </form>
  );
}
