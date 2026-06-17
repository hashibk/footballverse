import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { MatchCard } from "@/components/cards/match-card";
import { GlassCard } from "@/components/ui/glass-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getLiveMatches } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Live Matches" };
export const revalidate = 45;
export const dynamic = "force-dynamic";

export default async function LivePage() {
  const live = await getLiveMatches();
  return (
    <PageShell title="Live Match Center" kicker="30-60 second cache">
      <div className="grid gap-5 lg:grid-cols-[1fr_.72fr]">
        <div className="grid gap-4">
          {live.length ? (
            live.map((match) => <MatchCard key={match.id} match={match} />)
          ) : (
            <EmptyApiState title="No live matches right now" message="The page is querying football-data.org with status=IN_PLAY and no local matches are being injected." />
          )}
        </div>
        <GlassCard className="p-5">
          <h2 className="text-2xl font-black text-white">Timeline</h2>
          <p className="mt-4 text-sm leading-6 text-white/58">Live events appear here only when the active provider returns in-play match detail.</p>
        </GlassCard>
      </div>
    </PageShell>
  );
}
