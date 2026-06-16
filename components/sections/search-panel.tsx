"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { useFootballStore } from "@/hooks/use-football-store";
import { leagues, players, teams } from "@/lib/mock-data";

const index = [
  ...players.map((item) => ({ label: item.name, type: "Player", href: `/players/${item.id}` })),
  ...teams.map((item) => ({ label: item.name, type: "Team", href: `/teams/${item.id}` })),
  ...leagues.map((item) => ({ label: item.name, type: "League", href: `/leagues/${item.id}` })),
  ...Array.from(new Set(leagues.map((item) => item.country))).map((country) => ({ label: country, type: "Country", href: "/leagues" }))
];

export function SearchPanel() {
  const [query, setQuery] = useState("");
  const { recentSearches, addRecentSearch } = useFootballStore();

  const results = useMemo(() => {
    if (!query.trim()) return index.slice(0, 8);
    return index.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())).slice(0, 10);
  }, [query]);

  return (
    <GlassCard className="p-5">
      <label className="relative block">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search players, teams, leagues or countries"
          className="h-14 w-full rounded-md border border-white/10 bg-pitch-950/70 pl-12 pr-4 text-base font-bold text-white outline-none transition placeholder:text-white/30 focus:border-electric"
          aria-label="Global search"
        />
      </label>
      {recentSearches.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {recentSearches.map((item) => <span key={item} className="rounded-md bg-white/8 px-2.5 py-1 text-xs font-bold text-white/55">{item}</span>)}
        </div>
      ) : null}
      <div className="mt-5 grid gap-2">
        {results.map((item) => (
          <Link
            key={`${item.type}-${item.label}`}
            href={item.href}
            onClick={() => addRecentSearch(item.label)}
            className="flex items-center justify-between rounded-md border border-white/8 bg-white/[0.04] px-4 py-3 font-bold text-white transition hover:border-electric/35 hover:bg-white/8"
          >
            <span>{item.label}</span>
            <span className="text-xs font-black text-electric">{item.type}</span>
          </Link>
        ))}
      </div>
    </GlassCard>
  );
}
