import {
  Activity,
  Crosshair,
  History,
  ShieldCheck,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { SummonerSearch } from "@/components/SummonerSearch";
import { StatCard } from "@/components/StatCard";

const features = [
  {
    title: "Summoner Profiles",
    body: "Rank, level, recent form, and core stats presented in one fast overview.",
    icon: ShieldCheck
  },
  {
    title: "Match History",
    body: "Scan wins, losses, queue types, KDA, builds, damage, and team context.",
    icon: History
  },
  {
    title: "Champion Performance",
    body: "Find your strongest picks by win rate, KDA, farming, damage, and vision.",
    icon: Crosshair
  },
  {
    title: "Ranked Progression",
    body: "Track recent performance trends and the stats that move your climb.",
    icon: TrendingUp
  }
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <section className="container-shell relative min-h-[calc(100vh-72px)] py-12 sm:py-16 lg:py-20">
        <div className="absolute inset-x-4 top-16 -z-10 h-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Search summoner + decode your ranked trends
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            Master your League performance
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Analyze ranked stats, match history, champion performance, and
            trends with a clean dashboard built for fast post-game review.
          </p>

          <div className="mt-9 w-full max-w-3xl">
            <SummonerSearch size="hero" />
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="panel overflow-hidden p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="muted-label">Live Preview</p>
                <h2 className="mt-2 text-xl font-semibold text-white">
                  Ranked pulse
                </h2>
              </div>
              <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-sm font-medium text-emerald-200">
                +8.4% WR
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard label="Win Rate" value="58%" tone="emerald" />
              <StatCard label="Avg KDA" value="4.1" tone="cyan" />
              <StatCard label="CS / Min" value="7.4" tone="violet" />
            </div>
            <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-surface-950/60 p-4">
              <div className="flex h-44 items-end gap-2">
                {[46, 68, 54, 78, 62, 88, 74, 93, 69, 84, 96, 77].map(
                  (height, index) => (
                    <div
                      className="flex flex-1 items-end rounded-t-lg bg-gradient-to-t from-cyan-500/25 to-emerald-300/80"
                      key={`${height}-${index}`}
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {features.slice(0, 2).map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell pb-16" id="features">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  title,
  body,
  icon: Icon
}: {
  title: string;
  body: string;
  icon: typeof Activity;
}) {
  return (
    <article className="panel p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-300/30">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
    </article>
  );
}
