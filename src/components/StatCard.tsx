import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  tone?: "emerald" | "cyan" | "blue" | "violet" | "gold" | "rose";
};

const toneMap: Record<NonNullable<StatCardProps["tone"]>, string> = {
  emerald: "from-[#064e3b] to-[#111827] text-[#a7f3d0]",
  cyan: "from-[#0f766e] to-[#111827] text-[#99f6e4]",
  blue: "from-[#172554] to-[#111827] text-[#bfdbfe]",
  violet: "from-[#312e81] to-[#111827] text-[#ddd6fe]",
  gold: "from-[#78350f] to-[#111827] text-[#fde68a]",
  rose: "from-[#7f1d1d] to-[#111827] text-[#fecaca]"
};

export function StatCard({
  label,
  value,
  detail,
  tone = "cyan"
}: StatCardProps) {
  return (
    <article
      className={cn(
        "rounded-xl border border-[#26324a] bg-gradient-to-br p-4 shadow-card",
        toneMap[tone]
      )}
    >
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
      {detail ? <p className="mt-1 text-sm text-slate-400">{detail}</p> : null}
    </article>
  );
}
