import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://footballverse.app"),
  title: {
    default: "FootballVerse - Live Football Scores, Stats, Transfers and Predictions",
    template: "%s | FootballVerse"
  },
  description: "A premium football information platform for live scores, standings, players, transfers, odds, predictions and analytics.",
  openGraph: {
    title: "FootballVerse",
    description: "Live football scores, elite analytics, transfers, injuries and match intelligence.",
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
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
