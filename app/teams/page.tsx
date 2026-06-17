import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { TeamCard } from "@/components/cards/team-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionTeams, getDefaultCompetition } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Teams" };
export const dynamic = "force-dynamic";

export default async function TeamsPage() {
  const teams = await getCompetitionTeams();

  return (
    <PageShell title="Teams" kicker={`${getDefaultCompetition()} clubs from football-data.org`}>
      {teams.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{teams.map((team) => <TeamCard key={team.id} team={team} />)}</div>
      ) : (
        <EmptyApiState title="No teams returned" message="The active API key is being used, but the selected competition did not return teams." />
      )}
    </PageShell>
  );
}
