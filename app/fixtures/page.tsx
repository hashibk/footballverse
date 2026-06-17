import type { Metadata } from "next";
import { CalendarDays, Filter } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { MatchCard } from "@/components/cards/match-card";
import { Button } from "@/components/ui/button";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionMatches, getDefaultCompetition, getDefaultSeason } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Fixtures" };
export const revalidate = 300;
export const dynamic = "force-dynamic";

export default async function FixturesPage() {
  const fixtures = await getCompetitionMatches();

  return (
    <PageShell title="Fixtures" kicker="Country, league, date and season filters">
      <div className="mb-6 flex flex-wrap gap-3">
        {["API connected", getDefaultCompetition(), `Season ${getDefaultSeason()}`].map((item) => (
          <Button key={item} variant="secondary" size="sm">
            <Filter size={15} /> {item}
          </Button>
        ))}
        <Button size="sm">
          <CalendarDays size={15} /> Pick date
        </Button>
      </div>
      {fixtures.length ? (
        <div className="grid gap-4 lg:grid-cols-3">{fixtures.map((match) => <MatchCard key={match.id} match={match} />)}</div>
      ) : (
        <EmptyApiState title="No fixtures returned" message="football-data.org returned no matches for the active competition and season." />
      )}
    </PageShell>
  );
}
