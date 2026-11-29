import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "STEAMPLAY — Platform Katalog & Jual Beli Game Resmi",
  description:
    "Toko game digital terkemuka bertema Steam. Jelajahi ribuan game PC, RPG, aksi, dan penawaran diskon spesial. Proyek Praktikum Pemrograman Web 2026 oleh Raflitya (243040095).",
  keywords: ["Steam", "Game Store", "Next.js 16", "Jual Beli Game", "Praktikum Web", "Raflitya"],
  authors: [{ name: "Raflitya", url: "https://github.com/raflitya" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full">
      <body className="flex flex-col min-h-screen bg-[#0b0f15] text-[#c7d5e0] antialiased selection:bg-[#66c0f4] selection:text-[#0b0f15]">
        {/* Global Root Navigation Bar with Active Link indicator */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-1 w-full">{children}</main>

        {/* Global Root Footer */}
        <Footer />
      </body>
    </html>
  );
}
