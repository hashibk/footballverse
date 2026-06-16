import type { Metadata } from "next";
import { GitCompareArrows } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { CompactBars } from "@/components/sections/analytics-chart";

export const metadata: Metadata = { title: "Comparison Tools" };

export default function ComparePage() {
  return (
    <PageShell title="Comparison Tools" kicker="Match, team, player and H2H analyzers">
      <div className="grid gap-4 lg:grid-cols-3">
        {["Match Comparison", "Team Comparison", "Player Comparison", "Head-to-Head Analyzer", "Form Analyzer", "Historical Explorer"].map((item) => (
          <GlassCard key={item} className="p-5">
            <GitCompareArrows className="text-electric" />
            <h2 className="mt-4 text-xl font-black text-white">{item}</h2>
            <p className="mt-2 text-sm leading-6 text-white/58">Compare recent form, shot profile, possession, expected threat, injuries and transfer movement.</p>
          </GlassCard>
        ))}
      </div>
      <div className="mt-6">
        <CompactBars data={[{ name: "Form", value: 88 }, { name: "Attack", value: 76 }, { name: "Defense", value: 68 }, { name: "Depth", value: 81 }]} />
      </div>
    </PageShell>
  );
}
