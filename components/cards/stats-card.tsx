import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export function StatsCard({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-white/58">{label}</p>
        <span className="flex items-center gap-1 text-xs font-black text-electric">
          <ArrowUpRight size={14} /> {delta}
        </span>
      </div>
      <p className="mt-4 font-mono text-4xl font-black text-white">{value}</p>
    </GlassCard>
  );
}
