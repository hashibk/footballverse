import { NextResponse } from "next/server";
import { apiFootball, cacheTtl } from "@/api/services/apiFootball";

export const runtime = "nodejs";

const allowed = new Set([
  "leagues",
  "countries",
  "standings",
  "fixtures",
  "teams",
  "players",
  "transfers",
  "predictions",
  "odds",
  "injuries",
  "trophies",
  "sidelined"
]);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const endpoint = searchParams.get("endpoint");

  if (!endpoint || !allowed.has(endpoint)) {
    return NextResponse.json({ error: "Unsupported API-Football endpoint" }, { status: 400 });
  }

  const params: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    if (key !== "endpoint") params[key] = value;
  });

  const ttl = endpoint === "fixtures" && params.live ? cacheTtl.live : endpoint === "fixtures" ? cacheTtl.fixtures : endpoint === "standings" ? cacheTtl.standings : cacheTtl.static;
  const data = await apiFootball(endpoint, params, { cacheTtl: ttl });
  return NextResponse.json({ data, cachedFor: ttl });
}
