import type {
  FixtureSummary,
  InjurySummary,
  LeagueSummary,
  PlayerSummary,
  PredictionSummary,
  StandingRow,
  TeamSummary,
  TransferSummary
} from "@/types/football";

export const teams: TeamSummary[] = [
  { id: 33, name: "Manchester United", logo: "https://media.api-sports.io/football/teams/33.png", country: "England", form: "WDLWW" },
  { id: 40, name: "Liverpool", logo: "https://media.api-sports.io/football/teams/40.png", country: "England", form: "WWDWW" },
  { id: 42, name: "Arsenal", logo: "https://media.api-sports.io/football/teams/42.png", country: "England", form: "WLWWW" },
  { id: 541, name: "Real Madrid", logo: "https://media.api-sports.io/football/teams/541.png", country: "Spain", form: "WWWWW" },
  { id: 529, name: "Barcelona", logo: "https://media.api-sports.io/football/teams/529.png", country: "Spain", form: "DWWLW" },
  { id: 157, name: "Bayern Munich", logo: "https://media.api-sports.io/football/teams/157.png", country: "Germany", form: "WWLDW" }
];

export const leagues: LeagueSummary[] = [
  { id: 39, name: "Premier League", logo: "https://media.api-sports.io/football/leagues/39.png", country: "England", season: 2025, gradient: "from-[#00ff88] to-[#00cfff]" },
  { id: 140, name: "La Liga", logo: "https://media.api-sports.io/football/leagues/140.png", country: "Spain", season: 2025, gradient: "from-[#ffb800] to-[#ff4d4f]" },
  { id: 135, name: "Serie A", logo: "https://media.api-sports.io/football/leagues/135.png", country: "Italy", season: 2025, gradient: "from-[#00cfff] to-[#6d7cff]" },
  { id: 78, name: "Bundesliga", logo: "https://media.api-sports.io/football/leagues/78.png", country: "Germany", season: 2025, gradient: "from-[#ff4d4f] to-[#00ff88]" },
  { id: 61, name: "Ligue 1", logo: "https://media.api-sports.io/football/leagues/61.png", country: "France", season: 2025, gradient: "from-[#00ff88] to-[#8b5cf6]" },
  { id: 2, name: "UEFA Champions League", logo: "https://media.api-sports.io/football/leagues/2.png", country: "Europe", season: 2025, gradient: "from-[#00cfff] to-[#00ff88]" }
];

export const fixtures: FixtureSummary[] = [
  {
    id: 1,
    league: "Premier League",
    venue: "Old Trafford",
    kickoff: "20:00",
    status: "LIVE",
    minute: 67,
    home: teams[0],
    away: teams[1],
    goals: { home: 2, away: 2 },
    stats: { possessionHome: 54, shotsHome: 13, shotsAway: 11, cornersHome: 6, cornersAway: 4, cardsHome: 1, cardsAway: 2 }
  },
  {
    id: 2,
    league: "La Liga",
    venue: "Santiago Bernabeu",
    kickoff: "22:00",
    status: "NS",
    home: teams[3],
    away: teams[4],
    goals: { home: null, away: null },
    stats: { possessionHome: 50, shotsHome: 0, shotsAway: 0, cornersHome: 0, cornersAway: 0, cardsHome: 0, cardsAway: 0 }
  },
  {
    id: 3,
    league: "Bundesliga",
    venue: "Allianz Arena",
    kickoff: "18:30",
    status: "FT",
    home: teams[5],
    away: teams[2],
    goals: { home: 3, away: 1 },
    stats: { possessionHome: 61, shotsHome: 18, shotsAway: 8, cornersHome: 8, cornersAway: 3, cardsHome: 2, cardsAway: 3 }
  }
];

export const players: PlayerSummary[] = [
  { id: 1, name: "Kylian Mbappe", photo: "https://media.api-sports.io/football/players/278.png", team: "Real Madrid", position: "Forward", nationality: "France", goals: 26, assists: 8 },
  { id: 2, name: "Erling Haaland", photo: "https://media.api-sports.io/football/players/1100.png", team: "Manchester City", position: "Forward", nationality: "Norway", goals: 29, assists: 5 },
  { id: 3, name: "Jude Bellingham", photo: "https://media.api-sports.io/football/players/762.png", team: "Real Madrid", position: "Midfielder", nationality: "England", goals: 15, assists: 10 },
  { id: 4, name: "Mohamed Salah", photo: "https://media.api-sports.io/football/players/306.png", team: "Liverpool", position: "Forward", nationality: "Egypt", goals: 19, assists: 13 }
];

export const standings: StandingRow[] = [
  { rank: 1, team: "Liverpool", played: 28, won: 20, drawn: 6, lost: 2, gd: 42, points: 66 },
  { rank: 2, team: "Arsenal", played: 28, won: 19, drawn: 5, lost: 4, gd: 38, points: 62 },
  { rank: 3, team: "Manchester City", played: 28, won: 18, drawn: 6, lost: 4, gd: 35, points: 60 },
  { rank: 4, team: "Aston Villa", played: 28, won: 16, drawn: 5, lost: 7, gd: 18, points: 53 },
  { rank: 5, team: "Manchester United", played: 28, won: 15, drawn: 4, lost: 9, gd: 11, points: 49 }
];

export const transfers: TransferSummary[] = [
  { id: 1, player: "Victor Osimhen", from: "Napoli", to: "Chelsea", date: "2026-06-12", type: "Rumor" },
  { id: 2, player: "Florian Wirtz", from: "Bayer Leverkusen", to: "Real Madrid", date: "2026-06-10", type: "Monitoring" },
  { id: 3, player: "Xavi Simons", from: "PSG", to: "RB Leipzig", date: "2026-06-08", type: "Loan option" }
];

export const injuries: InjurySummary[] = [
  { id: 1, player: "Kevin De Bruyne", club: "Manchester City", injury: "Hamstring", expectedReturn: "2 weeks", position: "Midfielder" },
  { id: 2, player: "Pedri", club: "Barcelona", injury: "Muscle fatigue", expectedReturn: "Doubtful", position: "Midfielder" },
  { id: 3, player: "Eder Militao", club: "Real Madrid", injury: "Knee", expectedReturn: "Late June", position: "Defender" }
];

export const predictions: PredictionSummary[] = [
  { id: 1, fixture: "Manchester United vs Liverpool", homeWin: 32, draw: 24, awayWin: 44, insight: "Liverpool edge transition threat and shot volume." },
  { id: 2, fixture: "Real Madrid vs Barcelona", homeWin: 58, draw: 22, awayWin: 20, insight: "Madrid projected to control central zones." },
  { id: 3, fixture: "Bayern Munich vs Arsenal", homeWin: 46, draw: 27, awayWin: 27, insight: "High tempo, narrow expected-goals gap." }
];

export const chartData = [
  { name: "Goals", value: 82 },
  { name: "Assists", value: 57 },
  { name: "Shots", value: 312 },
  { name: "xG", value: 71 },
  { name: "Press", value: 88 }
];
