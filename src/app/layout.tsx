import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EcoQuest — Gamified Environmental Action",
  description: "Complete eco-challenges, track your carbon footprint, earn NFT badges, and compete with your community for a greener planet.",
  manifest: "/manifest.json",
  themeColor: "#2E7D32",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
