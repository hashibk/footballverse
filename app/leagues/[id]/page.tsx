import type { Metadata } from "next";
import Image from "next/image";
import { Trophy } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { MatchCard } from "@/components/cards/match-card";
import { PlayerCard } from "@/components/cards/player-card";
import { TeamCard } from "@/components/cards/team-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionMatches, getCompetitionScorers, getCompetitionStandings, getCompetitionTeams, getCompetitions, getDefaultCompetition, getDefaultSeason } from "@/lib/football-data-adapter";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const leagues = await getCompetitions();
  const league = leagues.find((item) => String(item.id) === id);
  return { title: league ? `${league.name} Standings, Fixtures and Stats` : "League Details" };
}

export const revalidate = 1800;
export const dynamic = "force-dynamic";

export default async function LeagueDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const leagues = await getCompetitions();
  const league = leagues.find((item) => String(item.id) === id) ?? leagues[0];
  const competition = league?.code ?? getDefaultCompetition();
  const [standings, fixtures, players, teams] = await Promise.all([
    getCompetitionStandings(competition),
    getCompetitionMatches(competition, getDefaultSeason(), 6),
    getCompetitionScorers(competition),
    getCompetitionTeams(competition)
  ]);

  return (
    <PageShell title={league?.name ?? competition} kicker={`${league?.country ?? "Competition"} - Season ${getDefaultSeason()}`}>
      <div className="grid gap-5 lg:grid-cols-[.68fr_1fr]">
        <GlassCard className="p-6">
          {league?.logo ? <Image src={league.logo} alt="" width={94} height={94} className="h-24 w-24 object-contain" /> : null}
          <div className="mt-5 flex flex-wrap gap-2">
            {["Overview", "Standings", "Fixtures", "Teams", "Top Scorers"].map((tab) => (
              <span key={tab} className="rounded-md bg-white/8 px-3 py-2 text-sm font-black text-white/66">{tab}</span>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/10 p-5">
            <Trophy className="text-electric" /> <h2 className="text-xl font-black">Current Standings</h2>
          </div>
          {standings.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm">
                <thead className="text-white/45">
                  <tr>{["#", "Team", "P", "W", "D", "L", "GD", "Pts"].map((head) => <th key={head} className="px-4 py-3 text-left">{head}</th>)}</tr>
                </thead>
                <tbody>
                  {standings.map((row) => (
                    <tr key={row.team} className="border-t border-white/8">
                      <td className="px-4 py-3 font-black text-electric">{row.rank}</td>
                      <td className="px-4 py-3 font-black text-white">{row.team}</td>
                      <td className="px-4 py-3">{row.played}</td>
                      <td className="px-4 py-3">{row.won}</td>
                      <td className="px-4 py-3">{row.drawn}</td>
                      <td className="px-4 py-3">{row.lost}</td>
                      <td className="px-4 py-3">{row.gd}</td>
                      <td className="px-4 py-3 font-black text-white">{row.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-5">
              <EmptyApiState title="No standings returned" message="The active provider returned no standings for this competition and season." />
            </div>
          )}
        </GlassCard>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {fixtures.length ? fixtures.map((match) => <MatchCard key={match.id} match={match} />) : <EmptyApiState title="No fixtures returned" message="No API fixtures are available for this competition and season." />}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {players.length ? players.map((player) => <PlayerCard key={player.id} player={player} />) : <EmptyApiState title="No scorers returned" message="No API scorer rows are available for this competition and season." />}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {teams.length ? teams.map((team) => <TeamCard key={team.id} team={team} />) : <EmptyApiState title="No teams returned" message="No API team rows are available for this competition and season." />}
      </div>
    </PageShell>
  );
}
