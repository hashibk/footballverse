import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PredictionCard } from "@/components/cards/info-cards";
import { predictions } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Predictions" };
export const revalidate = 300;

export default function PredictionsPage() {
  return (
    <PageShell title="Predictions Center" kicker="Win probability models">
      <div className="grid gap-4 lg:grid-cols-3">{predictions.map((prediction) => <PredictionCard key={prediction.id} prediction={prediction} />)}</div>
    </PageShell>
  );
}
