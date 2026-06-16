# FootballVerse

FootballVerse is a production-ready Next.js football information platform scaffolded for API-Football. It includes a premium dark sports UI, API caching layer, Prisma schema, reusable cards, live center, standings, fixtures, teams, players, transfers, injuries, odds, predictions, search and comparison tools.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Shadcn-style primitives
- Lucide Icons
- Recharts
- Zustand
- Next.js API routes
- PostgreSQL with Prisma
- Redis-ready API caching
- NextAuth

## Setup

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run dev
```

Add these values in `.env`:

```bash
API_FOOTBALL_KEY=
API_FOOTBALL_BASE_URL=https://v3.football.api-sports.io
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/footballverse
REDIS_URL=redis://localhost:6379
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```

## API-Football Integration

The reusable service lives at `api/services/apiFootball.ts`.

It handles:

- API key headers
- typed endpoint wrapper
- retry on transient failure
- 429 backoff
- Redis caching when `REDIS_URL` is present
- in-memory development fallback cache
- Next.js `revalidate` integration

Cache policy:

- static league/team/player data: 24 hours
- standings: 30 minutes
- fixtures: 5 minutes
- live scores: 30-60 seconds

Server endpoint:

```bash
/api/football?endpoint=fixtures&live=all
/api/football?endpoint=standings&league=39&season=2025
```

## Routes

- `/`
- `/live`
- `/fixtures`
- `/standings`
- `/leagues`
- `/leagues/[id]`
- `/teams`
- `/teams/[id]`
- `/players`
- `/players/[id]`
- `/transfers`
- `/predictions`
- `/statistics`
- `/top-scorers`
- `/top-assists`
- `/injuries`
- `/odds`
- `/search`
- `/compare`
- `/news`

## Database

`prisma/schema.prisma` stores:

- users
- accounts and sessions for NextAuth
- favorites
- watchlists
- notifications
- search history

## Deployment

1. Create a Vercel project.
2. Add environment variables from `.env.example`.
3. Provision PostgreSQL and Redis.
4. Run `npm run prisma:generate`.
5. Run Prisma migrations against production.
6. Deploy with `npm run build`.

The app ships with mock data so the UI works before an API-Football key is configured. Once the key is present, route handlers and server components can call `footballApi` to hydrate pages with live data.
