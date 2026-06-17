import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionStandings, getDefaultCompetition } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Standings" };
export const revalidate = 1800;
export const dynamic = "force-dynamic";

export default async function StandingsPage() {
  const standings = await getCompetitionStandings();

  return (
    <PageShell title="Standings" kicker="30 minute cache policy">
      <GlassCard className="overflow-hidden">
        <div className="flex items-center gap-2 border-b border-white/10 p-5">
          <Trophy className="text-electric" /> <h2 className="text-xl font-black">{getDefaultCompetition()} Table</h2>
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
            <EmptyApiState title="No standings returned" message="football-data.org returned no table for the active competition and season." />
          </div>
        )}
      </GlassCard>
    </PageShell>
  );
}
