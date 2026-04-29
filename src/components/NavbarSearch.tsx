"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { regions, type Region } from "@/types/lol";

export function NavbarSearch() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [region, setRegion] = useState<Region>("NA");
  const canSearch = name.trim().length >= 2;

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
      className="flex h-11 w-full items-center gap-2 rounded-lg border border-[#26324a] bg-[#111827] p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition focus-within:border-[#14b8a6]"
      onSubmit={onSubmit}
    >
      <Search className="ml-2 h-4 w-4 shrink-0 text-[#14b8a6]" />
      <input
        aria-label="Search Riot ID"
        className="min-w-0 flex-1 bg-transparent text-sm font-medium text-white outline-none placeholder:text-[#64748b]"
        onChange={(event) => setName(event.target.value)}
        placeholder="Search Riot ID, e.g. Faker#KR1"
        value={name}
      />
      <select
        aria-label="Region"
        className="h-8 rounded-md border border-[#334155] bg-[#1f2937] px-2 text-xs font-black text-[#a7f3d0] outline-none"
        onChange={(event) => setRegion(event.target.value as Region)}
        value={region}
      >
        {regions.map((regionOption) => (
          <option className="bg-[#111827] text-white" key={regionOption} value={regionOption}>
            {regionOption}
          </option>
        ))}
      </select>
      <button
        className="grid h-8 w-10 shrink-0 place-items-center rounded-md bg-[#14b8a6] text-[#06121f] transition hover:bg-[#2dd4bf] disabled:cursor-not-allowed disabled:opacity-35"
        disabled={!canSearch}
        type="submit"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
