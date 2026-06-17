import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import type { TeamSummary } from "@/types/football";

export function TeamCard({ team }: { team: TeamSummary }) {
  return (
    <Link href={`/teams/${team.id}`} className="group block">
      <GlassCard className="p-5">
        <div className="flex items-center justify-between gap-4">
          {team.logo ? (
            <Image src={team.logo} alt="" width={58} height={58} className="h-14 w-14 object-contain transition group-hover:scale-105" />
          ) : (
            <div className="grid h-14 w-14 place-items-center rounded-md border border-white/10 bg-white/8 text-lg font-black text-electric">
              {team.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <Star className="text-white/25 transition group-hover:fill-electric group-hover:text-electric" size={19} />
        </div>
        <h3 className="mt-5 text-lg font-black text-white">{team.name}</h3>
        <p className="text-sm font-bold text-white/50">{team.country}</p>
        <div className="mt-4 flex gap-1">
          {(team.form ?? "WDWLW").split("").map((letter, index) => (
            <span key={`${letter}-${index}`} className="grid h-7 w-7 place-items-center rounded-md bg-white/8 text-xs font-black text-electric">
              {letter}
            </span>
          ))}
        </div>
      </GlassCard>
    </Link>
  );
}
