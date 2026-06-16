import type { ReactNode } from "react";

export function PageShell({ title, kicker, children }: { title: string; kicker?: string; children: ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-28 pt-10 sm:px-6 md:pb-16">
      <div className="mb-8">
        {kicker ? <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-electric">{kicker}</p> : null}
        <h1 className="max-w-4xl text-4xl font-black text-white sm:text-6xl">{title}</h1>
      </div>
      {children}
    </main>
  );
}
