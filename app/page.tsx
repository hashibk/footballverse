import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bell, Gauge, Radio, Search, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { MatchCard } from "@/components/cards/match-card";
import { LeagueCard } from "@/components/cards/league-card";
import { PlayerCard } from "@/components/cards/player-card";
import { TeamCard } from "@/components/cards/team-card";
import { StatsCard } from "@/components/cards/stats-card";
import { AnalyticsChart } from "@/components/sections/analytics-chart";
import { EmptyApiState } from "@/components/ui/api-state";
import { getCompetitionMatches, getCompetitionScorers, getCompetitionTeams, getCompetitions, getDefaultCompetition, getCompetitionStandings } from "@/lib/football-data-adapter";

export const revalidate = 300;
export const dynamic = "force-dynamic";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "FootballVerse",
  url: "https://footballverse.app",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://footballverse.app/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

export default async function Home() {
  const [fixtures, leagues, teams, players, standings] = await Promise.all([
    getCompetitionMatches(getDefaultCompetition(), undefined, 6),
    getCompetitions(),
    getCompetitionTeams(),
    getCompetitionScorers(),
    getCompetitionStandings()
  ]);
  const chartData = players.slice(0, 6).map((player) => ({ name: player.name.split(" ").at(-1) ?? player.name, value: player.goals }));

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        <Image src="/images/stadium-hero.png" alt="" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,13,.96),rgba(5,7,13,.62),rgba(5,7,13,.88))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(0,255,136,.24),transparent_26rem)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.04fr_.96fr]">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-electric/30 bg-electric/10 px-3 py-1.5 text-sm font-black text-electric">
              <Radio size={16} className="animate-pulse-score" /> Live intelligence for the global game
            </div>
            <h1 className="text-5xl font-black leading-[0.95] text-white sm:text-7xl lg:text-8xl">FootballVerse</h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-white/72">
              Elite live scores, fixtures, standings, teams and scorer analytics wired directly to football-data.org.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/live">Open Live Center <ArrowRight size={17} /></Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/statistics">Explore Stats</Link>
              </Button>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
              <StatsCard label="Competitions" value={String(leagues.length)} delta="API" />
              <StatsCard label="Tracked clubs" value={String(teams.length)} delta={getDefaultCompetition()} />
              <StatsCard label="Table rows" value={String(standings.length)} delta="Live key" />
            </div>
          </div>
          <div className="space-y-4 lg:justify-self-end">
            {fixtures[0] ? <MatchCard match={fixtures[0]} /> : <EmptyApiState title="No fixture returned" message="The homepage is waiting on football-data.org match data for the active competition." />}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white">Control Room</h2>
                <Sparkles className="text-electric" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <Mini label="Alerts" icon={Bell} />
                <Mini label="Scout" icon={Search} />
                <Mini label="Form" icon={Gauge} />
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <Section title="Trending Matches" href="/fixtures">
        {fixtures.length ? (
          <div className="grid gap-4 lg:grid-cols-3">{fixtures.map((match) => <MatchCard key={match.id} match={match} />)}</div>
        ) : (
          <EmptyApiState title="No matches returned" message="football-data.org returned no matches for the active competition and season." />
        )}
      </Section>
      <Section title="Featured Leagues" href="/leagues">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{leagues.map((league) => <LeagueCard key={league.id} league={league} />)}</div>
      </Section>
      <Section title="Top Teams" href="/teams">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{teams.map((team) => <TeamCard key={team.id} team={team} />)}</div>
      </Section>
      <Section title="Top Players" href="/players">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{players.map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      </Section>
      <Section title="Stats Center" href="/statistics">
        {chartData.length ? <AnalyticsChart data={chartData} /> : <EmptyApiState title="No scorer metrics returned" message="The chart appears when football-data.org returns scorer data for the active competition." />}
      </Section>
    </main>
  );
}

function Section({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-3xl font-black text-white">{title}</h2>
        <Link href={href} className="flex items-center gap-1 text-sm font-black text-electric">
          View all <ArrowRight size={16} />
        </Link>
      </div>
      {children}
    </section>
  );
}

function Mini({ label, icon: Icon }: { label: string; icon: typeof ShieldCheck }) {
  return (
    <div className="rounded-md border border-white/10 bg-pitch-950/70 p-3">
      <Icon className="mx-auto text-cyan" size={22} />
      <p className="mt-2 text-xs font-black text-white/60">{label}</p>
    </div>
  );
}
