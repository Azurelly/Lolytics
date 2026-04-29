import Image from "next/image";
import { cn } from "@/lib/utils";
import { gameAssetUrl } from "@/lib/lolAssets";

type ItemIconProps = {
  name: string;
  compact?: boolean;
  bare?: boolean;
};

const tones = [
  "from-[#14b8a6] to-[#2563eb]",
  "from-[#10b981] to-[#0f766e]",
  "from-[#f59e0b] to-[#92400e]",
  "from-[#8b5cf6] to-[#4338ca]",
  "from-[#f43f5e] to-[#991b1b]"
];

export function ItemIcon({ name, compact = false, bare = false }: ItemIconProps) {
  const index = name.length % tones.length;
  const assetUrl = gameAssetUrl(name);

  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-md border border-[#334155] bg-gradient-to-br text-[10px] font-bold text-white shadow-inner",
        tones[index],
        compact ? "h-6 w-6" : "h-8 w-8",
        bare && "rounded-none border-0 bg-none shadow-none"
      )}
      title={name}
    >
      {assetUrl ? (
        <Image
          alt=""
          className="object-cover"
          fill
          sizes={compact ? "24px" : "32px"}
          src={assetUrl}
          unoptimized
        />
      ) : (
        name.slice(0, 1).toUpperCase()
      )}
    </div>
  );
}
