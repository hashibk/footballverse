import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { TeamCard } from "@/components/cards/team-card";
import { teams } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Teams" };

export default function TeamsPage() {
  return (
    <PageShell title="Teams" kicker="Club intelligence">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{teams.map((team) => <TeamCard key={team.id} team={team} />)}</div>
    </PageShell>
  );
}
