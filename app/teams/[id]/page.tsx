import type { Metadata } from "next";
import Image from "next/image";
import { Shield } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { MatchCard } from "@/components/cards/match-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionMatches, getCompetitionTeams } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Team Details" };
export const revalidate = 86400;
export const dynamic = "force-dynamic";

export default async function TeamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const teams = await getCompetitionTeams();
  const team = teams.find((item) => String(item.id) === id);
  const fixtures = (await getCompetitionMatches()).filter((match) => String(match.home.id) === id || String(match.away.id) === id);

  return (
    <PageShell title={team?.name ?? "Team"} kicker={team ? `${team.country} club profile` : "football-data.org profile"}>
      {team ? (
        <div className="grid gap-5 lg:grid-cols-[.45fr_1fr]">
          <GlassCard className="p-6">
            {team.logo ? (
              <Image src={team.logo} alt="" width={120} height={120} className="h-28 w-28 object-contain" />
            ) : (
              <div className="grid h-28 w-28 place-items-center rounded-md border border-white/10 bg-white/8 text-3xl font-black text-electric">{team.name.slice(0, 2).toUpperCase()}</div>
            )}
            <p className="mt-5 flex items-center gap-2 text-sm font-bold text-white/65"><Shield size={17} /> {team.country}</p>
          </GlassCard>
          <EmptyApiState title="Provider profile" message="This page only displays fields returned by football-data.org. Coach, injury, market and invented form data have been removed." />
        </div>
      ) : (
        <EmptyApiState title="Team not found" message="The active football-data.org competition did not return a team matching this URL." />
      )}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {fixtures.length ? fixtures.map((match) => <MatchCard key={match.id} match={match} />) : <EmptyApiState title="No team fixtures returned" message="No API matches in the active competition are linked to this team." />}
      </div>
    </PageShell>
  );
}
