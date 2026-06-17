import { footballData } from "@/api/services/footballData";
import type { FixtureSummary, LeagueSummary, MatchStatus, PlayerSummary, StandingRow, TeamSummary } from "@/types/football";

const defaultCompetition = process.env.DEFAULT_COMPETITION_CODE ?? "PL";
const defaultSeason = Number(process.env.DEFAULT_SEASON ?? 2025);

const gradients = [
  "from-[#00ff88] to-[#00cfff]",
  "from-[#ffb800] to-[#ff4d4f]",
  "from-[#00cfff] to-[#6d7cff]",
  "from-[#ff4d4f] to-[#00ff88]",
  "from-[#00ff88] to-[#8b5cf6]",
  "from-[#00cfff] to-[#00ff88]"
];

type Area = {
  name?: string;
};

type Competition = {
  id: number;
  name: string;
  code?: string;
  emblem?: string | null;
  area?: Area;
  currentSeason?: {
    startDate?: string;
  };
};

type Team = {
  id: number;
  name: string;
  shortName?: string;
  tla?: string;
  crest?: string | null;
  area?: Area;
};

type Match = {
  id: number;
  utcDate?: string;
  status?: string;
  minute?: number;
  competition?: {
    name?: string;
  };
  venue?: string | null;
  homeTeam: Team;
  awayTeam: Team;
  score?: {
    fullTime?: {
      home?: number | null;
      away?: number | null;
    };
  };
};

type Scorer = {
  player: {
    id: number;
    name: string;
    section?: string;
    nationality?: string;
  };
  team?: Team;
  goals?: number;
  assists?: number | null;
};

type Standing = {
  position: number;
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  goalDifference: number;
  points: number;
  team: Team;
};

export function getDefaultCompetition() {
  return defaultCompetition;
}

export function getDefaultSeason() {
  return defaultSeason;
}

export async function getCompetitions(): Promise<LeagueSummary[]> {
  const payload = await footballData<{ competitions?: Competition[] }>("competitions");
  return (payload.competitions ?? []).map(mapCompetition);
}

export async function getCompetitionTeams(competition = defaultCompetition, season = defaultSeason): Promise<TeamSummary[]> {
  try {
    const payload = await footballData<{ teams?: Team[] }>("competition-teams", { competition, season });
    return (payload.teams ?? []).map(mapTeam);
  } catch (error) {
    if (isProviderEmpty(error)) return [];
    throw error;
  }
}

export async function getCompetitionScorers(competition = defaultCompetition, season = defaultSeason, limit = 12): Promise<PlayerSummary[]> {
  try {
    const payload = await footballData<{ scorers?: Scorer[] }>("scorers", { competition, season, limit });
    return (payload.scorers ?? []).map(mapScorer);
  } catch (error) {
    if (isProviderEmpty(error)) return [];
    throw error;
  }
}

export async function getCompetitionStandings(competition = defaultCompetition, season = defaultSeason): Promise<StandingRow[]> {
  try {
    const payload = await footballData<{ standings?: Array<{ table?: Standing[] }> }>("standings", { competition, season });
    const table = payload.standings?.[0]?.table ?? [];
    return table.map((row) => ({
      rank: row.position,
      team: row.team.name,
      played: row.playedGames,
      won: row.won,
      drawn: row.draw,
      lost: row.lost,
      gd: row.goalDifference,
      points: row.points
    }));
  } catch (error) {
    if (isProviderEmpty(error)) return [];
    throw error;
  }
}

export async function getCompetitionMatches(competition = defaultCompetition, season = defaultSeason, limit = 12): Promise<FixtureSummary[]> {
  try {
    const payload = await footballData<{ matches?: Match[] }>("competition-matches", { competition, season });
    return (payload.matches ?? []).slice(0, limit).map(mapMatch);
  } catch (error) {
    if (isProviderEmpty(error)) return [];
    throw error;
  }
}

export async function getLiveMatches(): Promise<FixtureSummary[]> {
  try {
    const payload = await footballData<{ matches?: Match[] }>("matches", { status: "IN_PLAY" });
    return (payload.matches ?? []).map(mapMatch);
  } catch (error) {
    if (isProviderEmpty(error)) return [];
    throw error;
  }
}

export async function getSearchIndex() {
  const [competitions, teams, scorers] = await Promise.all([
    getCompetitions(),
    getCompetitionTeams().catch(() => [] as TeamSummary[]),
    getCompetitionScorers().catch(() => [] as PlayerSummary[])
  ]);

  return [
    ...scorers.map((item) => ({ label: item.name, type: "Player", href: `/players/${item.id}` })),
    ...teams.map((item) => ({ label: item.name, type: "Team", href: `/teams/${item.id}` })),
    ...competitions.map((item) => ({ label: item.name, type: "League", href: `/leagues/${item.id}` })),
    ...Array.from(new Set(competitions.map((item) => item.country).filter(Boolean))).map((country) => ({
      label: country,
      type: "Country",
      href: "/leagues"
    }))
  ];
}

function mapCompetition(competition: Competition, index: number): LeagueSummary {
  return {
    id: competition.id,
    code: competition.code,
    name: competition.name,
    logo: competition.emblem,
    country: competition.area?.name ?? "Global",
    season: competition.currentSeason?.startDate ? Number(competition.currentSeason.startDate.slice(0, 4)) : defaultSeason,
    gradient: gradients[index % gradients.length]
  };
}

function mapTeam(team: Team): TeamSummary {
  return {
    id: team.id,
    name: team.shortName || team.name,
    logo: team.crest,
    country: team.area?.name ?? "Unknown"
  };
}

function mapScorer(scorer: Scorer): PlayerSummary {
  return {
    id: scorer.player.id,
    name: scorer.player.name,
    photo: scorer.team?.crest,
    team: scorer.team?.shortName || scorer.team?.name || "Unattached",
    position: scorer.player.section ?? "Player",
    nationality: scorer.player.nationality ?? "Unknown",
    goals: scorer.goals ?? 0,
    assists: scorer.assists ?? 0
  };
}

function mapMatch(match: Match): FixtureSummary {
  return {
    id: match.id,
    league: match.competition?.name ?? "Competition",
    venue: match.venue ?? "Venue TBA",
    kickoff: formatKickoff(match.utcDate),
    status: mapStatus(match.status),
    minute: match.minute,
    home: mapTeam(match.homeTeam),
    away: mapTeam(match.awayTeam),
    goals: {
      home: match.score?.fullTime?.home ?? null,
      away: match.score?.fullTime?.away ?? null
    },
    stats: {
      possessionHome: 0,
      shotsHome: 0,
      shotsAway: 0,
      cornersHome: 0,
      cornersAway: 0,
      cardsHome: 0,
      cardsAway: 0
    }
  };
}

function mapStatus(status?: string): MatchStatus {
  if (status === "IN_PLAY") return "LIVE";
  if (status === "PAUSED") return "HT";
  if (status === "FINISHED") return "FT";
  if (status === "POSTPONED" || status === "SUSPENDED" || status === "CANCELLED") return "PST";
  return "NS";
}

function formatKickoff(value?: string) {
  if (!value) return "TBA";
  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Karachi"
  }).format(new Date(value));
}

function isProviderEmpty(error: unknown) {
  return error instanceof Error && (error.message.includes("football-data.org 404") || error.message.includes("football-data.org 403"));
}
