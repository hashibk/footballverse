import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/layout/page-shell";
import { TransferCard } from "@/components/cards/info-cards";
import { transfers } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Transfer Center" };
export const revalidate = 86400;

export default function TransfersPage() {
  return (
    <PageShell title="Transfer Center" kicker="Market tracker">
      <div className="mb-6 flex flex-wrap gap-3">{["League", "Country", "Season", "Rumors"].map((filter) => <Button key={filter} variant="secondary" size="sm">{filter}</Button>)}</div>
      <div className="grid gap-4 lg:grid-cols-3">{transfers.map((transfer) => <TransferCard key={transfer.id} transfer={transfer} />)}</div>
    </PageShell>
  );
}
