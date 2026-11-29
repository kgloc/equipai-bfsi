import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const viewport: Viewport = { themeColor: "#03070f", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL("https://equipai-bfsi.vercel.app"),
  title: "EquipAI BFSI — Real-Time AI for Banking & Finance",
  description: "AI-powered dashboards, risk triggers, and market analytics for Indian banks, NBFCs, AMCs and brokerages. Replace PowerBI at a fraction of the cost.",
  keywords: ["BFSI AI India", "banking AI dashboard", "risk assessment AI", "real-time market analytics", "NBFC AI", "portfolio analytics India"],
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  openGraph: { title: "EquipAI BFSI", description: "Real-Time AI for Banking & Finance India", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body className={inter.className}>{children}</body></html>
  );
}
