import { ChevronDown } from "lucide-react";
import { regions, type Region } from "@/types/lol";
import { cn } from "@/lib/utils";

type RegionSelectorProps = {
  value: Region;
  onChange: (region: Region) => void;
  compact?: boolean;
};

export function RegionSelector({
  value,
  onChange,
  compact = false
}: RegionSelectorProps) {
  return (
    <label
      className={cn(
        "group relative flex items-center rounded-lg border border-[#334155] bg-[#0f172a] text-sm text-slate-100 transition focus-within:border-[#14b8a6]",
        compact ? "h-11 px-3" : "h-14 px-4"
      )}
    >
      <span className="sr-only">Region</span>
      <select
        aria-label="Region"
        className="h-full appearance-none bg-transparent pr-7 font-semibold outline-none"
        value={value}
        onChange={(event) => onChange(event.target.value as Region)}
      >
        {regions.map((region) => (
          <option className="bg-surface-900 text-white" key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-slate-500 transition group-focus-within:text-[#14b8a6]" />
    </label>
  );
}
