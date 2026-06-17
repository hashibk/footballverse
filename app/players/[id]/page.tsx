import type { Metadata } from "next";
import Image from "next/image";
import { Flag, Shirt } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionScorers } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Player Profile" };
export const revalidate = 86400;
export const dynamic = "force-dynamic";

export default async function PlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const players = await getCompetitionScorers();
  const player = players.find((item) => String(item.id) === id);

  return (
    <PageShell title={player?.name ?? "Player"} kicker={player ? `${player.position} - ${player.team}` : "football-data.org profile"}>
      {player ? (
        <>
          <div className="grid gap-5 lg:grid-cols-[.45fr_1fr]">
            <GlassCard className="p-6 text-center">
              {player.photo ? (
                <Image src={player.photo} alt="" width={180} height={180} className="mx-auto h-40 w-40 rounded-full border border-white/10 object-contain" />
              ) : (
                <div className="mx-auto grid h-40 w-40 place-items-center rounded-full border border-white/10 bg-white/8 text-4xl font-black text-electric">{player.name.slice(0, 2).toUpperCase()}</div>
              )}
              <div className="mt-5 grid gap-3 text-left">
                <p className="flex items-center gap-2 text-sm font-bold text-white/65"><Flag size={17} /> {player.nationality}</p>
                <p className="flex items-center gap-2 text-sm font-bold text-white/65"><Shirt size={17} /> {player.position}</p>
              </div>
            </GlassCard>
            <EmptyApiState title="Provider profile" message="This page only displays player fields returned by football-data.org scorer data. Unsupported profile fields have been removed." />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Metric label="Goals" value={player.goals} />
            <Metric label="Assists" value={player.assists} />
          </div>
        </>
      ) : (
        <EmptyApiState title="Player not found" message="The active football-data.org scorer endpoint did not return a player matching this URL." />
      )}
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
