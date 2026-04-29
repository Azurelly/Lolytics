import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Region } from "@/types/lol";

type SummonerNameLinkProps = {
  children?: React.ReactNode;
  className?: string;
  name: string;
  region: Region;
};

export function SummonerNameLink({
  children,
  className,
  name,
  region
}: SummonerNameLinkProps) {
  return (
    <Link
      className={cn(
        "transition hover:text-[#14b8a6] focus:outline-none focus:text-[#14b8a6]",
        className
      )}
      href={`/summoner/${region.toLowerCase()}/${encodeURIComponent(name)}`}
      title={name}
    >
      {children ?? name}
    </Link>
  );
}
