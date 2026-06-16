import { GlassCard } from "@/components/ui/glass-card";
import type { InjurySummary, PredictionSummary, TransferSummary } from "@/types/football";

export function TransferCard({ transfer }: { transfer: TransferSummary }) {
  return (
    <GlassCard className="p-4">
      <p className="text-lg font-black text-white">{transfer.player}</p>
      <p className="mt-2 text-sm font-bold text-white/55">{transfer.from} {"->"} {transfer.to}</p>
      <div className="mt-4 flex items-center justify-between text-xs font-black">
        <span className="rounded-md bg-electric/15 px-2.5 py-1 text-electric">{transfer.type}</span>
        <span className="text-white/45">{transfer.date}</span>
      </div>
    </GlassCard>
  );
}

export function InjuryCard({ injury }: { injury: InjurySummary }) {
  return (
    <GlassCard className="p-4">
      <p className="text-lg font-black text-white">{injury.player}</p>
      <p className="text-sm font-bold text-white/55">{injury.club} - {injury.position}</p>
      <p className="mt-4 rounded-md bg-danger/12 px-3 py-2 text-sm font-bold text-danger">{injury.injury}</p>
      <p className="mt-3 text-xs font-black uppercase tracking-[0.16em] text-white/45">Return: {injury.expectedReturn}</p>
    </GlassCard>
  );
}

export function PredictionCard({ prediction }: { prediction: PredictionSummary }) {
  return (
    <GlassCard className="p-5">
      <h3 className="text-lg font-black text-white">{prediction.fixture}</h3>
      <p className="mt-2 text-sm font-medium text-white/55">{prediction.insight}</p>
      <div className="mt-5 space-y-3">
        <Bar label="Home" value={prediction.homeWin} />
        <Bar label="Draw" value={prediction.draw} />
        <Bar label="Away" value={prediction.awayWin} />
      </div>
    </GlassCard>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-black text-white/55">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-elite-gradient" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
