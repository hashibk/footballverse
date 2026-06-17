import { NextResponse } from "next/server";
import {
  footballData,
  normalizeFootballDataResource,
  ttlForFootballData,
  type FootballDataParams
} from "@/api/services/footballData";

export const runtime = "nodejs";

const unsupportedResources = new Set([
  "transfers",
  "predictions",
  "odds",
  "injuries",
  "trophies",
  "sidelined",
  "lineups",
  "events",
  "statistics",
  "head-to-head"
]);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requested = searchParams.get("resource") ?? searchParams.get("endpoint");

  if (!requested) {
    return NextResponse.json({ error: "Missing resource. Try resource=competitions or endpoint=fixtures." }, { status: 400 });
  }

  if (unsupportedResources.has(requested)) {
    return NextResponse.json(
      {
        error: `${requested} is not provided by football-data.org v4. Connect a provider that supports this resource before rendering it.`
      },
      { status: 501 }
    );
  }

  const resource = normalizeFootballDataResource(requested);
  if (!resource) {
    return NextResponse.json({ error: "Unsupported football-data.org resource" }, { status: 400 });
  }

  const params: FootballDataParams = {};
  searchParams.forEach((value, key) => {
    if (key !== "endpoint" && key !== "resource") params[key] = value;
  });

  if (requested === "live" || requested === "livescore" || params.live !== undefined) {
    params.status = params.status ?? "IN_PLAY";
  }

  const ttl = ttlForFootballData(resource, params);
  const data = await footballData(resource, params, { cacheTtl: ttl });
  return NextResponse.json({ provider: "football-data.org", resource, data, cachedFor: ttl });
}
