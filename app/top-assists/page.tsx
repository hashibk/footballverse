import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PlayerCard } from "@/components/cards/player-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionScorers } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Top Assists" };
export const dynamic = "force-dynamic";

export default async function TopAssistsPage() {
  const players = await getCompetitionScorers();

  return (
    <PageShell title="Top Assists" kicker="Creators leaderboard">
      {players.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[...players].sort((a, b) => b.assists - a.assists).map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      ) : (
        <EmptyApiState title="No assist data returned" message="The page is connected to football-data.org scorers and has no local fallback data." />
      )}
    </PageShell>
  );
}
