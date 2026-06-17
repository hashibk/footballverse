import Redis from "ioredis";

export type FootballDataResource =
  | "areas"
  | "competitions"
  | "matches"
  | "teams"
  | "persons"
  | "standings"
  | "scorers"
  | "competition-matches"
  | "competition-teams"
  | "team-matches"
  | "person-matches";

export type FootballDataParams = Record<string, string | number | boolean | undefined>;

type RequestOptions = {
  cacheTtl?: number;
  retries?: number;
  unfold?: {
    lineups?: boolean;
    bookings?: boolean;
    substitutions?: boolean;
    goals?: boolean;
  };
};

const BASE_URL = (process.env.FOOTBALL_DATA_BASE_URL ?? "https://api.football-data.org/v4").trim();
const API_KEY = process.env.FOOTBALL_DATA_API_KEY?.trim();
const redis = process.env.REDIS_URL
  ? new Redis(process.env.REDIS_URL, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      connectTimeout: 500,
      enableOfflineQueue: false
    })
  : null;
let redisAvailable = Boolean(redis);
const memoryCache = new Map<string, { expiresAt: number; value: unknown }>();

redis?.on("error", () => {
  redisAvailable = false;
});

export const footballDataCacheTtl = {
  live: 45,
  matches: 300,
  standings: 1800,
  profiles: 86400,
  static: 86400
};

export const footballDataAliases: Record<string, FootballDataResource> = {
  countries: "areas",
  leagues: "competitions",
  fixtures: "matches",
  livescore: "matches",
  live: "matches",
  teams: "teams",
  players: "persons",
  player: "persons",
  standings: "standings",
  "top-scorers": "scorers",
  scorers: "scorers"
};

function cacheKey(resource: string, params: FootballDataParams) {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}:${value}`)
    .join("|");
  return `football-data:${resource}:${query}`;
}

async function getCached<T>(key: string): Promise<T | null> {
  const redisClient = await getRedisClient();
  if (redisClient) {
    try {
      const value = await redisClient.get(key);
      return value ? (JSON.parse(value) as T) : null;
    } catch {
      redisAvailable = false;
    }
  }

  const item = memoryCache.get(key);
  if (!item || item.expiresAt < Date.now()) return null;
  return item.value as T;
}

async function setCached<T>(key: string, value: T, ttl: number) {
  const redisClient = await getRedisClient();
  if (redisClient) {
    try {
      await redisClient.set(key, JSON.stringify(value), "EX", ttl);
      return;
    } catch {
      redisAvailable = false;
    }
  }

  memoryCache.set(key, { value, expiresAt: Date.now() + ttl * 1000 });
}

async function getRedisClient() {
  if (!redis || !redisAvailable) return null;

  try {
    if (redis.status === "wait") await redis.connect();
    return redis.status === "ready" ? redis : null;
  } catch {
    redisAvailable = false;
    return null;
  }
}

async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

function buildPath(resource: FootballDataResource, params: FootballDataParams) {
  const competition = params.competition ?? params.competitionCode ?? params.league;
  const team = params.team;
  const person = params.person ?? params.player;

  switch (resource) {
    case "standings":
      if (!competition) throw new Error("football-data standings require competition, competitionCode, or league.");
      return `/competitions/${competition}/standings`;
    case "scorers":
      if (!competition) throw new Error("football-data scorers require competition, competitionCode, or league.");
      return `/competitions/${competition}/scorers`;
    case "competition-matches":
      if (!competition) throw new Error("competition-matches require competition, competitionCode, or league.");
      return `/competitions/${competition}/matches`;
    case "competition-teams":
      if (!competition) throw new Error("competition-teams require competition, competitionCode, or league.");
      return `/competitions/${competition}/teams`;
    case "team-matches":
      if (!team) throw new Error("team-matches require team.");
      return `/teams/${team}/matches`;
    case "person-matches":
      if (!person) throw new Error("person-matches require person or player.");
      return `/persons/${person}/matches`;
    default:
      return `/${resource}`;
  }
}

function shouldOmitParam(key: string) {
  return ["resource", "endpoint", "competition", "competitionCode", "league", "team", "person", "player", "live"].includes(key);
}

function buildHeaders(options: RequestOptions) {
  if (!API_KEY) {
    throw new Error("FOOTBALL_DATA_API_KEY is missing. Add it to your environment to fetch live data from football-data.org.");
  }

  return {
    "X-Auth-Token": API_KEY,
    ...(options.unfold?.lineups ? { "X-Unfold-Lineups": "true" } : {}),
    ...(options.unfold?.bookings ? { "X-Unfold-Bookings": "true" } : {}),
    ...(options.unfold?.substitutions ? { "X-Unfold-Subs": "true" } : {}),
    ...(options.unfold?.goals ? { "X-Unfold-Goals": "true" } : {})
  };
}

export function normalizeFootballDataResource(resource: string): FootballDataResource | null {
  const normalized = footballDataAliases[resource] ?? resource;
  const allowed: FootballDataResource[] = [
    "areas",
    "competitions",
    "matches",
    "teams",
    "persons",
    "standings",
    "scorers",
    "competition-matches",
    "competition-teams",
    "team-matches",
    "person-matches"
  ];
  return allowed.includes(normalized as FootballDataResource) ? (normalized as FootballDataResource) : null;
}

export function ttlForFootballData(resource: FootballDataResource, params: FootballDataParams) {
  if (resource === "matches" && (params.status === "IN_PLAY" || params.live !== undefined)) {
    return footballDataCacheTtl.live;
  }
  if (resource === "matches" || resource.endsWith("-matches")) return footballDataCacheTtl.matches;
  if (resource === "standings" || resource === "scorers") return footballDataCacheTtl.standings;
  if (resource === "teams" || resource === "persons" || resource === "competition-teams") return footballDataCacheTtl.profiles;
  return footballDataCacheTtl.static;
}

export async function footballData<T>(
  resource: FootballDataResource,
  params: FootballDataParams = {},
  options: RequestOptions = {}
): Promise<T> {
  const ttl = options.cacheTtl ?? ttlForFootballData(resource, params);
  const key = cacheKey(resource, params);
  const cached = await getCached<T>(key);
  if (cached) return cached;

  const path = buildPath(resource, params);
  const query = new URLSearchParams();
  Object.entries(params).forEach(([name, value]) => {
    if (value !== undefined && !shouldOmitParam(name)) query.set(name, String(value));
  });

  const queryString = query.toString();
  const url = `${BASE_URL}${path}${queryString ? `?${queryString}` : ""}`;
  const retries = options.retries ?? 2;
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: buildHeaders(options),
        next: { revalidate: ttl }
      });

      if ((response.status === 429 || response.status >= 500) && attempt < retries) {
        await delay(800 * (attempt + 1));
        continue;
      }

      if (!response.ok) {
        const body = await response.text();
        throw new Error(`football-data.org ${response.status}: ${body || response.statusText}`);
      }

      const payload = (await response.json()) as T;
      await setCached(key, payload, ttl);
      return payload;
    } catch (error) {
      lastError = error;
      if (attempt < retries) await delay(500 * (attempt + 1));
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Unknown football-data.org request failure");
}

export const footballDataApi = {
  areas: (params: FootballDataParams = {}) => footballData("areas", params),
  competitions: (params: FootballDataParams = {}) => footballData("competitions", params),
  matches: (params: FootballDataParams = {}) => footballData("matches", params),
  teams: (params: FootballDataParams = {}) => footballData("teams", params),
  persons: (params: FootballDataParams = {}) => footballData("persons", params),
  standings: (competition: string | number, params: FootballDataParams = {}) => footballData("standings", { ...params, competition }),
  scorers: (competition: string | number, params: FootballDataParams = {}) => footballData("scorers", { ...params, competition }),
  competitionMatches: (competition: string | number, params: FootballDataParams = {}) => footballData("competition-matches", { ...params, competition }),
  competitionTeams: (competition: string | number, params: FootballDataParams = {}) => footballData("competition-teams", { ...params, competition }),
  teamMatches: (team: string | number, params: FootballDataParams = {}) => footballData("team-matches", { ...params, team }),
  personMatches: (person: string | number, params: FootballDataParams = {}) => footballData("person-matches", { ...params, person })
};
