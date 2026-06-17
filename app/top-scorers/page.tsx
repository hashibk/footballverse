import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PlayerCard } from "@/components/cards/player-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionScorers } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Top Scorers" };
export const dynamic = "force-dynamic";

export default async function TopScorersPage() {
  const players = await getCompetitionScorers();

  return (
    <PageShell title="Top Scorers" kicker="Golden boot race">
      {players.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[...players].sort((a, b) => b.goals - a.goals).map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      ) : (
        <EmptyApiState title="No scorer data returned" message="The page is connected to football-data.org scorers and has no local fallback data." />
      )}
    </PageShell>
  );
}
