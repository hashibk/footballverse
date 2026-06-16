import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { LeagueCard } from "@/components/cards/league-card";
import { leagues } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Leagues" };
export const revalidate = 86400;

export default function LeaguesPage() {
  return (
    <PageShell title="Leagues" kicker="Pre-generated popular competitions">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{leagues.map((league) => <LeagueCard key={league.id} league={league} />)}</div>
    </PageShell>
  );
}
