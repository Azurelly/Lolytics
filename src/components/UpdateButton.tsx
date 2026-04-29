"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export function UpdateButton() {
  const [loading, setLoading] = useState(false);

  function update() {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 900);
  }

  return (
    <button
      className="focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#14b8a6] px-6 text-xs font-black text-[#06121f] shadow-[0_10px_22px_rgba(20,184,166,0.2)] transition hover:bg-[#2dd4bf] disabled:opacity-70"
      disabled={loading}
      onClick={update}
      type="button"
    >
      <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
      {loading ? "Updating" : "Update"}
    </button>
  );
}
