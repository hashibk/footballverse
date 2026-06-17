"use client";

import { RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const isFootballDataError = error.message.includes("football-data.org") || error.message.includes("FOOTBALL_DATA_API_KEY");

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl items-center px-4 py-12 sm:px-6">
      <GlassCard className="p-6">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-danger">Data provider error</p>
        <h1 className="mt-3 text-3xl font-black text-white">
          {isFootballDataError ? "football-data.org rejected the API request" : "Something went wrong"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-white/62">
          {isFootballDataError
            ? "Check that FOOTBALL_DATA_API_KEY in .env.local is the exact token from your football-data.org account, then restart the dev server."
            : "The page could not be rendered. Try again after checking the server logs."}
        </p>
        <Button onClick={reset} className="mt-6">
          <RefreshCcw size={16} /> Retry
        </Button>
      </GlassCard>
    </main>
  );
}
