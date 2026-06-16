export type MatchStatus = "NS" | "LIVE" | "HT" | "FT" | "PST";

export type TeamSummary = {
  id: number;
  name: string;
  logo: string;
  country: string;
  form?: string;
};

export type LeagueSummary = {
  id: number;
  name: string;
  logo: string;
  country: string;
  season: number;
  gradient: string;
};

export type PlayerSummary = {
  id: number;
  name: string;
  photo: string;
  team: string;
  position: string;
  nationality: string;
  goals: number;
  assists: number;
};

export type FixtureSummary = {
  id: number;
  league: string;
  venue: string;
  kickoff: string;
  status: MatchStatus;
  minute?: number;
  home: TeamSummary;
  away: TeamSummary;
  goals: {
    home: number | null;
    away: number | null;
  };
  stats: {
    possessionHome: number;
    shotsHome: number;
    shotsAway: number;
    cornersHome: number;
    cornersAway: number;
    cardsHome: number;
    cardsAway: number;
  };
};

export type TransferSummary = {
  id: number;
  player: string;
  from: string;
  to: string;
  date: string;
  type: string;
};

export type InjurySummary = {
  id: number;
  player: string;
  club: string;
  injury: string;
  expectedReturn: string;
  position: string;
};

export type PredictionSummary = {
  id: number;
  fixture: string;
  homeWin: number;
  draw: number;
  awayWin: number;
  insight: string;
};

export type StandingRow = {
  rank: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: number;
  points: number;
};
