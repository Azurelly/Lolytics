import { SearchX } from "lucide-react";
import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="panel max-w-lg p-8 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
        <SearchX className="h-6 w-6" />
      </div>
      <h1 className="mt-5 text-2xl font-semibold text-white">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
