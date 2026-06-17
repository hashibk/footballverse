# FootballVerse

FootballVerse is a production-ready Next.js football information platform scaffolded around football-data.org v4. It includes a premium dark sports UI, API caching layer, Prisma schema, reusable cards, live center, standings, fixtures, teams, players, search and statistics tools.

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

Add these values in `.env` when you are ready to connect live data:

```bash
FOOTBALL_DATA_API_KEY=
FOOTBALL_DATA_BASE_URL=https://api.football-data.org/v4
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/footballverse
REDIS_URL=redis://localhost:6379
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GITHUB_ID=
GITHUB_SECRET=
```

## football-data.org Integration

The active reusable service lives at `api/services/footballData.ts`.

It handles:

- `X-Auth-Token` authentication
- optional unfold headers for lineups, bookings, substitutions and goals
- typed resource wrapper
- resource aliases for old app naming, such as `fixtures` to `matches` and `leagues` to `competitions`
- retry on transient failure
- 429/5xx backoff
- Redis caching when `REDIS_URL` is present
- in-memory development fallback cache
- Next.js `revalidate` integration

Supported football-data.org resources:

- `areas`
- `competitions`
- `matches`
- `teams`
- `persons`
- `standings`
- `scorers`
- `competition-matches`
- `competition-teams`
- `team-matches`
- `person-matches`

Supported filters include:

- `season`
- `matchday`
- `date`
- `dateFrom`
- `dateTo`
- `status`
- `venue`
- `competitions`
- `areas`
- `limit`
- `offset`

Cache policy:

- static competition/team/person data: 24 hours
- standings and scorers: 30 minutes
- matches: 5 minutes
- live matches: 30-60 seconds

Server endpoint examples:

```bash
/api/football?resource=competitions
/api/football?resource=matches&date=TODAY
/api/football?endpoint=fixtures&dateFrom=2026-06-16&dateTo=2026-06-17
/api/football?resource=standings&competition=PL&season=2025
/api/football?resource=scorers&competition=PL&season=2025&limit=10
/api/football?resource=competition-teams&competition=CL&season=2025
```

Pages for modules not supported by football-data.org have been removed from the website surface.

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
- `/statistics`
- `/top-scorers`
- `/top-assists`
- `/search`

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
2. Add `FOOTBALL_DATA_API_KEY` in Vercel project environment variables before deployment.
3. Provision PostgreSQL and Redis when you enable persistent user features and shared production caching.
4. Run `npm run prisma:generate`.
5. Run Prisma migrations against production.
6. Deploy with `npm run build`.

The app depends on `FOOTBALL_DATA_API_KEY` for football content. Pages render football-data.org responses directly and do not fall back to local mock football data.
