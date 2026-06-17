import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PlayerCard } from "@/components/cards/player-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionScorers, getDefaultCompetition } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Players" };
export const dynamic = "force-dynamic";

export default async function PlayersPage() {
  const players = await getCompetitionScorers();

  return (
    <PageShell title="Players" kicker={`${getDefaultCompetition()} scorer profiles from football-data.org`}>
      {players.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{players.map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      ) : (
        <EmptyApiState title="No player data returned" message="football-data.org player lists are available through scorer endpoints for the active competition." />
      )}
    </PageShell>
  );
}
