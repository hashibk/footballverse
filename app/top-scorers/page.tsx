import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PlayerCard } from "@/components/cards/player-card";
import { players } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Top Scorers" };

export default function TopScorersPage() {
  return (
    <PageShell title="Top Scorers" kicker="Golden boot race">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[...players].sort((a, b) => b.goals - a.goals).map((player) => <PlayerCard key={player.id} player={player} />)}</div>
    </PageShell>
  );
}
