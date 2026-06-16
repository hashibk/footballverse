import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { MatchCard } from "@/components/cards/match-card";
import { GlassCard } from "@/components/ui/glass-card";
import { fixtures } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Live Matches" };
export const revalidate = 45;

export default function LivePage() {
  const live = fixtures.filter((match) => match.status === "LIVE");

  return (
    <PageShell title="Live Match Center" kicker="30-60 second cache">
      <div className="grid gap-5 lg:grid-cols-[1fr_.72fr]">
        <div className="grid gap-4">{live.map((match) => <MatchCard key={match.id} match={match} />)}</div>
        <GlassCard className="p-5">
          <h2 className="text-2xl font-black text-white">Timeline</h2>
          {["12' Goal: Bruno Fernandes", "27' Yellow card: Konate", "45+2' VAR check complete", "67' Goal: Mohamed Salah"].map((event) => (
            <div key={event} className="mt-4 border-l border-electric/35 pl-4 text-sm font-bold text-white/72">
              {event}
            </div>
          ))}
        </GlassCard>
      </div>
    </PageShell>
  );
}
