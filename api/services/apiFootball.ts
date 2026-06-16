import Redis from "ioredis";

export type ApiFootballEndpoint =
  | "leagues"
  | "countries"
  | "standings"
  | "fixtures"
  | "teams"
  | "players"
  | "transfers"
  | "predictions"
  | "odds"
  | "injuries"
  | "trophies"
  | "sidelined";

type ApiFootballResponse<T> = {
  get: string;
  parameters: Record<string, string | number>;
  errors: unknown[];
  results: number;
  paging: { current: number; total: number };
  response: T;
};

type RequestOptions = {
  cacheTtl?: number;
  retries?: number;
};

const BASE_URL = process.env.API_FOOTBALL_BASE_URL ?? "https://v3.football.api-sports.io";
const API_KEY = process.env.API_FOOTBALL_KEY;
const redis = process.env.REDIS_URL ? new Redis(process.env.REDIS_URL) : null;
const memoryCache = new Map<string, { expiresAt: number; value: unknown }>();

export const cacheTtl = {
  live: 45,
  fixtures: 300,
  standings: 1800,
  profiles: 86400,
  static: 86400
};

function cacheKey(endpoint: string, params: Record<string, string | number | undefined>) {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}:${value}`)
    .join("|");
  return `api-football:${endpoint}:${query}`;
}

async function getCached<T>(key: string): Promise<T | null> {
  if (redis) {
    const value = await redis.get(key);
    return value ? (JSON.parse(value) as T) : null;
  }

  const item = memoryCache.get(key);
  if (!item || item.expiresAt < Date.now()) return null;
  return item.value as T;
}

async function setCached<T>(key: string, value: T, ttl: number) {
  if (redis) {
    await redis.set(key, JSON.stringify(value), "EX", ttl);
    return;
  }

  memoryCache.set(key, { value, expiresAt: Date.now() + ttl * 1000 });
}

async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function apiFootball<T>(
  endpoint: ApiFootballEndpoint | string,
  params: Record<string, string | number | undefined> = {},
  options: RequestOptions = {}
): Promise<T> {
  const ttl = options.cacheTtl ?? cacheTtl.static;
  const key = cacheKey(endpoint, params);
  const cached = await getCached<T>(key);
  if (cached) return cached;

  if (!API_KEY) {
    throw new Error("API_FOOTBALL_KEY is missing. Add it to your environment to fetch live data.");
  }

  const query = new URLSearchParams();
  Object.entries(params).forEach(([name, value]) => {
    if (value !== undefined) query.set(name, String(value));
  });

  const queryString = query.toString();
  const url = `${BASE_URL}/${endpoint}${queryString ? `?${queryString}` : ""}`;
  const retries = options.retries ?? 2;
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "x-apisports-key": API_KEY },
        next: { revalidate: ttl }
      });

      if (response.status === 429 && attempt < retries) {
        await delay(800 * (attempt + 1));
        continue;
      }

      if (!response.ok) {
        throw new Error(`API-Football ${response.status}: ${response.statusText}`);
      }

      const payload = (await response.json()) as ApiFootballResponse<T>;
      if (payload.errors?.length) {
        throw new Error(`API-Football error: ${JSON.stringify(payload.errors)}`);
      }

      await setCached(key, payload.response, ttl);
      return payload.response;
    } catch (error) {
      lastError = error;
      if (attempt < retries) await delay(500 * (attempt + 1));
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Unknown API-Football request failure");
}

export const footballApi = {
  leagues: (season: number) => apiFootball("leagues", { season }, { cacheTtl: cacheTtl.static }),
  standings: (league: number, season: number) => apiFootball("standings", { league, season }, { cacheTtl: cacheTtl.standings }),
  fixtures: (params: Record<string, string | number | undefined>) => apiFootball("fixtures", params, { cacheTtl: cacheTtl.fixtures }),
  live: () => apiFootball("fixtures", { live: "all" }, { cacheTtl: cacheTtl.live }),
  teams: (params: Record<string, string | number | undefined>) => apiFootball("teams", params, { cacheTtl: cacheTtl.profiles }),
  players: (params: Record<string, string | number | undefined>) => apiFootball("players", params, { cacheTtl: cacheTtl.profiles }),
  transfers: (params: Record<string, string | number | undefined>) => apiFootball("transfers", params, { cacheTtl: cacheTtl.profiles }),
  predictions: (fixture: number) => apiFootball("predictions", { fixture }, { cacheTtl: cacheTtl.fixtures }),
  odds: (params: Record<string, string | number | undefined>) => apiFootball("odds", params, { cacheTtl: cacheTtl.fixtures }),
  injuries: (params: Record<string, string | number | undefined>) => apiFootball("injuries", params, { cacheTtl: cacheTtl.fixtures })
};
