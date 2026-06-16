import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PlayerCard } from "@/components/cards/player-card";
import { players } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Players" };

export default function PlayersPage() {
  return (
    <PageShell title="Players" kicker="Profiles, form and career metrics">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{players.map((player) => <PlayerCard key={player.id} player={player} />)}</div>
    </PageShell>
  );
}
