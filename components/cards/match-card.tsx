import Image from "next/image";
import { Activity, MapPin } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import type { FixtureSummary } from "@/types/football";

export function MatchCard({ match }: { match: FixtureSummary }) {
  const isLive = match.status === "LIVE";

  return (
    <GlassCard className="p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-md bg-white/8 px-2.5 py-1 text-xs font-black text-white/72">{match.league}</span>
        <span className={isLive ? "flex items-center gap-1 text-xs font-black text-electric" : "text-xs font-bold text-white/55"}>
          {isLive ? <Activity size={14} className="animate-pulse-score" /> : null}
          {isLive ? `${match.minute}' LIVE` : match.status}
        </span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <TeamBlock logo={match.home.logo} name={match.home.name} />
        <div className="rounded-md border border-white/10 bg-pitch-950/70 px-3 py-2 text-center font-mono text-3xl font-black text-white shadow-glow">
          {match.goals.home ?? "-"}:{match.goals.away ?? "-"}
        </div>
        <TeamBlock logo={match.away.logo} name={match.away.name} align="right" />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-bold text-white/60">
        <span>Poss {match.stats.possessionHome}%</span>
        <span>Shots {match.stats.shotsHome}-{match.stats.shotsAway}</span>
        <span>Corners {match.stats.cornersHome}-{match.stats.cornersAway}</span>
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs font-medium text-white/45">
        <MapPin size={14} /> {match.venue} - {match.kickoff}
      </p>
    </GlassCard>
  );
}

function TeamBlock({ logo, name, align = "left" }: { logo?: string | null; name: string; align?: "left" | "right" }) {
  return (
    <div className={align === "right" ? "flex flex-col items-end gap-2 text-right" : "flex flex-col gap-2"}>
      {logo ? (
        <Image src={logo} alt="" width={42} height={42} className="h-10 w-10 object-contain" />
      ) : (
        <div className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/8 text-xs font-black text-electric">
          {name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <p className="line-clamp-2 min-h-10 text-sm font-black text-white">{name}</p>
    </div>
  );
}
