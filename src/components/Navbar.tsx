import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { NavbarSearch } from "@/components/NavbarSearch";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#26324a] bg-[#080c17]">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:h-16 lg:flex-row lg:items-center lg:gap-6 lg:py-0">
        <Link className="flex shrink-0 items-center gap-3" href="/">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#14b8a6] to-[#2563eb] text-white shadow-[0_10px_24px_rgba(20,184,166,0.18)]">
            <BarChart3 className="h-[18px] w-[18px]" />
          </span>
          <span className="text-lg font-black tracking-tight text-white">
            Lolytics
          </span>
        </Link>

        <div className="min-w-0 flex-1 lg:ml-auto lg:max-w-2xl">
          <NavbarSearch />
        </div>
      </div>
    </header>
  );
}
