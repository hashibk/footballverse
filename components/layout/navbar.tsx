"use client";

import Link from "next/link";
import { Activity, BarChart3, CalendarDays, Home, Moon, Search, Shield, Trophy, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/live", label: "Live" },
  { href: "/fixtures", label: "Fixtures" },
  { href: "/leagues/39", label: "Leagues" },
  { href: "/teams/33", label: "Teams" },
  { href: "/players/1", label: "Players" },
  { href: "/transfers", label: "Transfers" },
  { href: "/statistics", label: "Stats" }
];

const mobile = [
  { href: "/", label: "Home", icon: Home },
  { href: "/live", label: "Live", icon: Activity },
  { href: "/fixtures", label: "Games", icon: CalendarDays },
  { href: "/statistics", label: "Stats", icon: BarChart3 },
  { href: "/search", label: "Search", icon: Search }
];

export function Navbar() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-pitch-950/78 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="FootballVerse home">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-elite-gradient text-pitch-950 shadow-glow">
              <Trophy size={21} />
            </span>
            <span className="text-lg font-black tracking-normal text-white">FootballVerse</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/8 hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="secondary" size="sm">
              <Link href="/search">
                <Search size={16} /> Search
              </Link>
            </Button>
            <Button variant="ghost" size="icon" aria-label="Toggle dark mode">
              <Moon size={18} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Profile">
              <UserRound size={18} />
            </Button>
          </div>
        </div>
      </header>
      <motion.nav
        initial={{ y: 90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed inset-x-3 bottom-3 z-50 rounded-lg border border-white/10 bg-pitch-900/92 p-2 shadow-2xl backdrop-blur-2xl md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5 gap-1">
          {mobile.map((item) => (
            <Link key={item.href} href={item.href} className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-md text-[11px] font-bold text-white/72 transition hover:bg-white/10 hover:text-electric">
              <item.icon size={18} aria-hidden />
              {item.label}
            </Link>
          ))}
        </div>
      </motion.nav>
    </>
  );
}
