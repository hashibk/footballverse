import type { Metadata } from "next";
import Image from "next/image";
import { Activity, Shield } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { MatchCard } from "@/components/cards/match-card";
import { AnalyticsChart, CompactBars } from "@/components/sections/analytics-chart";
import { chartData, fixtures, teams, transfers, injuries } from "@/lib/mock-data";
import { InjuryCard, TransferCard } from "@/components/cards/info-cards";

export const metadata: Metadata = { title: "Team Details" };
export const revalidate = 86400;

export default async function TeamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const team = teams.find((item) => String(item.id) === id) ?? teams[0];

  return (
    <PageShell title={team.name} kicker={`${team.country} club profile`}>
      <div className="grid gap-5 lg:grid-cols-[.45fr_1fr]">
        <GlassCard className="p-6">
          <Image src={team.logo} alt="" width={120} height={120} className="h-28 w-28 object-contain" />
          <p className="mt-5 flex items-center gap-2 text-sm font-bold text-white/65"><Shield size={17} /> Stadium: Elite Arena</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-bold text-white/65"><Activity size={17} /> Coach: First Team Manager</p>
          <div className="mt-5 flex gap-2">{(team.form ?? "WDWLW").split("").map((item, index) => <span key={index} className="grid h-9 w-9 place-items-center rounded-md bg-electric/15 font-black text-electric">{item}</span>)}</div>
        </GlassCard>
        <AnalyticsChart data={chartData} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">{fixtures.map((match) => <MatchCard key={match.id} match={match} />)}</div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3"><CompactBars data={chartData} />{transfers.slice(0, 1).map((item) => <TransferCard key={item.id} transfer={item} />)}{injuries.slice(0, 1).map((item) => <InjuryCard key={item.id} injury={item} />)}</div>
    </PageShell>
  );
}
