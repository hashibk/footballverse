import type { Metadata } from "next";
import { CalendarDays, Filter } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { MatchCard } from "@/components/cards/match-card";
import { Button } from "@/components/ui/button";
import { fixtures } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Fixtures" };
export const revalidate = 300;

export default function FixturesPage() {
  return (
    <PageShell title="Fixtures" kicker="Country, league, date and season filters">
      <div className="mb-6 flex flex-wrap gap-3">
        {["Today", "Tomorrow", "Premier League", "Season 2025"].map((item) => (
          <Button key={item} variant="secondary" size="sm">
            <Filter size={15} /> {item}
          </Button>
        ))}
        <Button size="sm">
          <CalendarDays size={15} /> Pick date
        </Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">{fixtures.map((match) => <MatchCard key={match.id} match={match} />)}</div>
    </PageShell>
  );
}
