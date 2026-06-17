import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SearchPanel } from "@/components/sections/search-panel";
import { getSearchIndex } from "@/lib/football-data-adapter";

export const metadata: Metadata = { title: "Search" };
export const dynamic = "force-dynamic";

export default async function SearchPage() {
  const index = await getSearchIndex();

  return (
    <PageShell title="Search FootballVerse" kicker="Autocomplete and recent searches">
      <SearchPanel index={index} />
    </PageShell>
  );
}
