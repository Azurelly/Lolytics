import { SlidersHorizontal } from "lucide-react";

const selectClass =
  "h-10 rounded-lg border border-white/10 bg-surface-900 px-3 text-sm font-medium text-slate-200 outline-none transition focus:border-cyan-300/50";

export function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-slate-300">
        <SlidersHorizontal className="h-4 w-4 text-cyan-200" />
        Filters
      </div>
      <select aria-label="Game count filter" className={selectClass} defaultValue="20">
        <option value="20">Last 20 games</option>
        <option value="10">Last 10 games</option>
        <option value="40">Last 40 games</option>
      </select>
      <select aria-label="Queue filter" className={selectClass} defaultValue="all">
        <option value="all">All queues</option>
        <option value="solo">Ranked Solo</option>
        <option value="flex">Ranked Flex</option>
        <option value="normal">Normal Draft</option>
        <option value="aram">ARAM</option>
      </select>
      <select aria-label="Champion filter" className={selectClass} defaultValue="all">
        <option value="all">All champions</option>
        <option value="kaisa">{"Kai'Sa"}</option>
        <option value="ahri">Ahri</option>
        <option value="jinx">Jinx</option>
      </select>
    </div>
  );
}
