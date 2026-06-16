import type { Metadata } from "next";
import Image from "next/image";
import { Trophy } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { MatchCard } from "@/components/cards/match-card";
import { PlayerCard } from "@/components/cards/player-card";
import { fixtures, leagues, players, standings, transfers } from "@/lib/mock-data";
import { TransferCard } from "@/components/cards/info-cards";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const league = leagues.find((item) => String(item.id) === id) ?? leagues[0];
  return { title: `${league.name} Standings, Fixtures and Stats` };
}

export function generateStaticParams() {
  return leagues.map((league) => ({ id: String(league.id) }));
}

export const revalidate = 1800;

export default async function LeagueDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const league = leagues.find((item) => String(item.id) === id) ?? leagues[0];

  return (
    <PageShell title={league.name} kicker={`${league.country} - Season ${league.season}`}>
      <div className="grid gap-5 lg:grid-cols-[.68fr_1fr]">
        <GlassCard className="p-6">
          <Image src={league.logo} alt="" width={94} height={94} className="h-24 w-24 object-contain" />
          <div className="mt-5 flex flex-wrap gap-2">
            {["Overview", "Standings", "Fixtures", "Statistics", "Top Scorers", "Transfers"].map((tab) => (
              <span key={tab} className="rounded-md bg-white/8 px-3 py-2 text-sm font-black text-white/66">{tab}</span>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/10 p-5">
            <Trophy className="text-electric" /> <h2 className="text-xl font-black">Current Standings</h2>
          </div>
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
        </GlassCard>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">{fixtures.map((match) => <MatchCard key={match.id} match={match} />)}</div>
      <div className="mt-6 grid gap-4 lg:grid-cols-4">{players.map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">{transfers.map((transfer) => <TransferCard key={transfer.id} transfer={transfer} />)}</div>
    </PageShell>
  );
}
