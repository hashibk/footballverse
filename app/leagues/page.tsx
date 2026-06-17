import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { LeagueCard } from "@/components/cards/league-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitions } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Leagues" };
export const revalidate = 86400;
export const dynamic = "force-dynamic";

export default async function LeaguesPage() {
  const leagues = await getCompetitions();

  return (
    <PageShell title="Leagues" kicker="football-data.org competitions">
      {leagues.length ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{leagues.map((league) => <LeagueCard key={league.id} league={league} />)}</div>
      ) : (
        <EmptyApiState title="No competitions returned" message="football-data.org responded successfully, but no competitions were available for this account or filter." />
      )}
    </PageShell>
  );
}
