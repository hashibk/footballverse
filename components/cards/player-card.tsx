import Image from "next/image";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import type { PlayerSummary } from "@/types/football";

export function PlayerCard({ player }: { player: PlayerSummary }) {
  return (
    <Link href={`/players/${player.id}`} className="group block">
      <GlassCard className="overflow-hidden">
        <div className="bg-gradient-to-br from-white/10 to-transparent p-5">
          {player.photo ? (
            <Image src={player.photo} alt="" width={140} height={140} className="mx-auto h-32 w-32 rounded-full border border-white/10 object-cover" />
          ) : (
            <div className="mx-auto grid h-32 w-32 place-items-center rounded-full border border-white/10 bg-white/8 text-3xl font-black text-electric">
              {player.name.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-lg font-black text-white">{player.name}</h3>
          <p className="text-sm font-bold text-white/50">{player.position} - {player.team}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Metric label="Goals" value={player.goals} />
            <Metric label="Assists" value={player.assists} />
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md bg-pitch-950/70 p-3">
      <p className="font-mono text-2xl font-black text-electric">{value}</p>
      <p className="text-xs font-bold text-white/45">{label}</p>
    </div>
  );
}
