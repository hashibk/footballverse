import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/layout/page-shell";
import { InjuryCard } from "@/components/cards/info-cards";
import { injuries } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Injuries" };
export const revalidate = 300;

export default function InjuriesPage() {
  return (
    <PageShell title="Injuries Center" kicker="Availability monitor">
      <div className="mb-6 flex flex-wrap gap-3">{["League", "Club", "Position", "Expected return"].map((filter) => <Button key={filter} variant="secondary" size="sm">{filter}</Button>)}</div>
      <div className="grid gap-4 lg:grid-cols-3">{injuries.map((injury) => <InjuryCard key={injury.id} injury={injury} />)}</div>
    </PageShell>
  );
}
