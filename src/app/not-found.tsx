import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[calc(100vh-72px)] items-center justify-center py-16">
      <EmptyState
        title="Page not found"
        description="This page is off the Rift. Head back and search for a summoner."
        action={
          <Link
            className="focus-ring rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-surface-950 transition hover:bg-cyan-200"
            href="/"
          >
            Back to search
          </Link>
        }
      />
    </div>
  );
}
