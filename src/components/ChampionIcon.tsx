import Image from "next/image";
import { cn } from "@/lib/utils";
import { championIconUrl } from "@/lib/lolAssets";

type ChampionIconProps = {
  name: string;
  tone?: string;
  size?: "xxs" | "xs" | "sm" | "md" | "lg" | "xl";
};

const sizeMap = {
  xxs: "h-4 w-4 text-[8px]",
  xs: "h-6 w-6 text-[9px]",
  sm: "h-8 w-8 text-[10px]",
  md: "h-12 w-12 text-xs",
  lg: "h-16 w-16 text-base",
  xl: "h-20 w-20 text-lg"
};

export function ChampionIcon({
  name,
  tone = "from-cyan-300 to-emerald-300",
  size = "md"
}: ChampionIconProps) {
  const initials = name
    .split(/[\s']/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br font-bold text-surface-950 shadow-lg ring-2 ring-white/10",
        tone,
        sizeMap[size]
      )}
      title={name}
    >
      <Image
        alt=""
        className="object-cover"
        fill
        src={championIconUrl(name)}
        sizes={size === "xl" ? "80px" : size === "lg" ? "64px" : size === "md" ? "48px" : size === "sm" ? "32px" : size === "xs" ? "24px" : "16px"}
        unoptimized
      />
      <span className="sr-only">{initials}</span>
    </div>
  );
}
