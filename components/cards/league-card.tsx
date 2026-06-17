import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import type { LeagueSummary } from "@/types/football";

export function LeagueCard({ league }: { league: LeagueSummary }) {
  return (
    <Link href={`/leagues/${league.id}`} className="group block">
      <GlassCard className="relative overflow-hidden p-5">
        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${league.gradient}`} />
        <div className="flex items-center gap-4">
          {league.logo ? (
            <Image src={league.logo} alt="" width={56} height={56} className="h-14 w-14 object-contain" />
          ) : (
            <div className="grid h-14 w-14 place-items-center rounded-md border border-white/10 bg-white/8 text-lg font-black text-electric">
              {league.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-black text-white">{league.name}</h3>
            <p className="text-sm font-bold text-white/50">{league.country} - {league.season}</p>
          </div>
          <ChevronRight className="text-white/35 transition group-hover:translate-x-1 group-hover:text-electric" />
        </div>
      </GlassCard>
    </Link>
  );
}
