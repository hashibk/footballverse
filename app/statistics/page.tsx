import type { Metadata } from "next";
import { AnalyticsChart, CompactBars } from "@/components/sections/analytics-chart";
import { PageShell } from "@/components/layout/page-shell";
import { PlayerCard } from "@/components/cards/player-card";
import { chartData, players } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Statistics Center" };

export default function StatisticsPage() {
  return (
    <PageShell title="Stats Center" kicker="Scorers, assists, cards and form">
      <div className="grid gap-5 lg:grid-cols-2">
        <AnalyticsChart data={chartData} />
        <CompactBars data={[{ name: "Yellow", value: 64 }, { name: "Red", value: 9 }, { name: "Corners", value: 118 }, { name: "Shots", value: 312 }]} />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{players.map((player) => <PlayerCard key={player.id} player={player} />)}</div>
    </PageShell>
  );
}
