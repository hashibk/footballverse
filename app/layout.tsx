import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://footballverse.app"),
  title: {
    default: "FootballVerse - Live Football Scores, Standings and Stats",
    template: "%s | FootballVerse"
  },
  description: "A premium football information platform for football-data.org scores, standings, teams, players and analytics.",
  openGraph: {
    title: "FootballVerse",
    description: "Live football scores, standings, teams, players and match intelligence.",
    type: "website",
    images: ["/images/stadium-hero.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "FootballVerse",
    description: "Live football scores and premium football analytics."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
