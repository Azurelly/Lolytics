# Lolytics

Barebones MVP for a modern League of Legends analytics website built with Next.js, TypeScript, Tailwind CSS, and mock data.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Riot API Setup

The app runs without external keys and falls back to mock data. To try live Riot data:

1. Create a Riot development API key from the Riot Developer Portal.
2. Create `.env.local` in the project root.
3. Add `RIOT_API_KEY=RGAPI-your-key-here`.
4. Restart the dev server.
5. Search using Riot ID format: `GameName#TagLine`, for example `Faker#KR1`.

Useful optional settings:

```bash
RIOT_MATCH_COUNT=10
RIOT_API_REVALIDATE_SECONDS=60
NEXT_PUBLIC_DDRAGON_VERSION=16.9.1
```

The Riot key is only read by server-side service files. Do not prefix it with
`NEXT_PUBLIC_`.

## Checks

```bash
npm run lint
npm run build
```

## Hosting And Data

Vercel is the easiest first host for this Next.js app because it supports Next.js deployments with minimal configuration and preview URLs for branches and pull requests.

This MVP does not need a database. When Riot API integration is added, use Postgres for cached summoner profiles, match summaries, refresh timestamps, and API rate-limit friendly responses. Supabase or Neon are practical first choices; Supabase is a strong default if auth, storage, or admin tooling becomes useful.

Riot API keys should only be read server-side through environment variables and never exposed to client components.
