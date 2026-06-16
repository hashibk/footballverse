import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return (
    <PageShell title="News Room" kicker="Editorial placeholder">
      <div className="grid gap-4 lg:grid-cols-3">
        {["Deadline day tracker", "Scouting notebook", "Tactical trends"].map((title) => (
          <GlassCard key={title} className="p-5">
            <h2 className="text-xl font-black text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/58">Connect a CMS or news provider here while FootballVerse keeps football data flowing through API-Football.</p>
          </GlassCard>
        ))}
      </div>
    </PageShell>
  );
}
