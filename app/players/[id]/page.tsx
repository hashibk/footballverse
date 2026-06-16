import type { Metadata } from "next";
import Image from "next/image";
import { Flag, Ruler, Shirt } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { AnalyticsChart } from "@/components/sections/analytics-chart";
import { chartData, players, transfers } from "@/lib/mock-data";
import { TransferCard } from "@/components/cards/info-cards";

export const metadata: Metadata = { title: "Player Profile" };
export const revalidate = 86400;

export default async function PlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const player = players.find((item) => String(item.id) === id) ?? players[0];

  return (
    <PageShell title={player.name} kicker={`${player.position} - ${player.team}`}>
      <div className="grid gap-5 lg:grid-cols-[.45fr_1fr]">
        <GlassCard className="p-6 text-center">
          <Image src={player.photo} alt="" width={180} height={180} className="mx-auto h-40 w-40 rounded-full border border-white/10 object-cover" />
          <div className="mt-5 grid gap-3 text-left">
            <p className="flex items-center gap-2 text-sm font-bold text-white/65"><Flag size={17} /> {player.nationality}</p>
            <p className="flex items-center gap-2 text-sm font-bold text-white/65"><Ruler size={17} /> 178 cm - 73 kg</p>
            <p className="flex items-center gap-2 text-sm font-bold text-white/65"><Shirt size={17} /> {player.position}</p>
          </div>
        </GlassCard>
        <AnalyticsChart data={chartData} />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Goals" value={player.goals} />
        <Metric label="Assists" value={player.assists} />
        <Metric label="Cards" value="4" />
        <Metric label="Minutes" value="2,430" />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">{transfers.map((transfer) => <TransferCard key={transfer.id} transfer={transfer} />)}</div>
    </PageShell>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <GlassCard className="p-5">
      <p className="font-mono text-4xl font-black text-electric">{value}</p>
      <p className="mt-1 text-sm font-bold text-white/50">{label}</p>
    </GlassCard>
  );
}
