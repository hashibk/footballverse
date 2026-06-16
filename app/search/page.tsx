import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SearchPanel } from "@/components/sections/search-panel";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <PageShell title="Search FootballVerse" kicker="Autocomplete and recent searches">
      <SearchPanel />
    </PageShell>
  );
}
