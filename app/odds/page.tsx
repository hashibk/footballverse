import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { predictions } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Odds Center" };
export const revalidate = 300;

export default function OddsPage() {
  return (
    <PageShell title="Odds Center" kicker="Pre-match and live markets">
      <div className="grid gap-4 lg:grid-cols-3">
        {predictions.map((item) => (
          <GlassCard key={item.id} className="p-5">
            <h2 className="text-lg font-black text-white">{item.fixture}</h2>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <Odd label="Home" value="2.10" heat={item.homeWin} />
              <Odd label="Draw" value="3.40" heat={item.draw} />
              <Odd label="Away" value="2.65" heat={item.awayWin} />
            </div>
          </GlassCard>
        ))}
      </div>
    </PageShell>
  );
}

function Odd({ label, value, heat }: { label: string; value: string; heat: number }) {
  return (
    <div className="rounded-md border border-white/10 p-3" style={{ background: `rgba(0, 255, 136, ${Math.max(0.08, heat / 180)})` }}>
      <p className="text-xs font-bold text-white/55">{label}</p>
      <p className="mt-1 font-mono text-2xl font-black text-white">{value}</p>
    </div>
  );
}
