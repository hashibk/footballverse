import type { Metadata } from "next";
import { AnalyticsChart, CompactBars } from "@/components/sections/analytics-chart";
import { PageShell } from "@/components/layout/page-shell";
import { PlayerCard } from "@/components/cards/player-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionScorers, getCompetitionStandings } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Statistics Center" };
export const dynamic = "force-dynamic";

export default async function StatisticsPage() {
  const [players, standings] = await Promise.all([getCompetitionScorers(), getCompetitionStandings()]);
  const chartData = players.slice(0, 6).map((player) => ({ name: player.name.split(" ").at(-1) ?? player.name, value: player.goals }));
  const tableData = standings.slice(0, 6).map((team) => ({ name: team.team, value: team.points }));

  return (
    <PageShell title="Stats Center" kicker="Scorers, assists, cards and form">
      <div className="grid gap-5 lg:grid-cols-2">
        {chartData.length ? <AnalyticsChart data={chartData} /> : <EmptyApiState title="No scorer metrics" message="The scorer endpoint returned no rows for the active competition." />}
        {tableData.length ? <CompactBars data={tableData} /> : <EmptyApiState title="No table metrics" message="The standings endpoint returned no rows for the active competition." />}
      </div>
      {players.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{players.map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      ) : null}
    </PageShell>
  );
}
