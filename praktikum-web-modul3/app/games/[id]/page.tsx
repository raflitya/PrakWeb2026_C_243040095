import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGameById, getAllGames, formatRupiah } from "@/data/games";
import GameDetailInteractive from "@/components/GameDetailInteractive";
import GameCard from "@/components/GameCard";
import { ArrowLeftIcon, CheckIcon, ShieldCheckIcon } from "@/components/Icons";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const games = getAllGames();
  return games.map((game) => ({
    id: game.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const game = getGameById(id);

  if (!game) {
    return {
      title: "Game Tidak Ditemukan — STEAMPLAY",
      description: "Game yang dicari tidak tersedia di katalog Steam.",
    };
  }

  return {
    title: `${game.title} — STEAMPLAY Store`,
    description: game.shortDescription,
  };
}

export default async function GameDetailPage({ params }: PageProps) {
  // Await params as mandated by Next.js 16 and rubric
  const { id } = await params;
  const game = getGameById(id);

  // Trigger 404 page if game ID not found
  if (!game) {
    notFound();
  }

  // Get other games for "Rekomendasi Lainnya"
  const otherGames = getAllGames()
    .filter((g) => g.id !== game.id)
    .slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center space-x-2 text-xs text-[#8f98a0]">
        <Link href="/" className="hover:text-[#66c0f4] transition-colors">
          Beranda
        </Link>
        <span>/</span>
        <Link href="/games" className="hover:text-[#66c0f4] transition-colors">
          Katalog Game
        </Link>
        <span>/</span>
        <span className="text-white font-semibold truncate max-w-xs">{game.title}</span>
      </nav>

      {/* Game Title Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {game.genres.map((genre) => (
            <span
              key={genre}
              className="text-[11px] font-bold bg-[#1b2838] text-[#66c0f4] px-2.5 py-0.5 rounded border border-[#2d4157]"
            >
              {genre}
            </span>
          ))}
          <span className="text-[11px] text-[#8f98a0]">
            ID Game: <code className="text-gray-300 font-mono">{game.id}</code>
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          {game.title}
        </h1>
        <p className="text-sm text-[#8f98a0]">{game.tagline}</p>
      </div>

      {/* Interactive Media Gallery & Purchase Box (Client Component Boundary) */}
      <GameDetailInteractive game={game} />

      {/* Detailed Game Description & About */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: About & Requirements (8 cols) */}
        <div className="lg:col-span-8 space-y-10">
          {/* About Section */}
          <section className="bg-[#121922] border border-[#233346] rounded-xl p-6 sm:p-8 space-y-6 shadow-md">
            <h2 className="text-xl font-bold text-white border-b border-[#1f2d3e] pb-3">
              Tentang Game Ini
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#c7d5e0] leading-relaxed">
              {game.aboutTheGame.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Features check list */}
            <div className="pt-4 border-t border-[#1f2d3e] space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Fitur Unggulan Game
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {game.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-[#94a5b8]">
                    <span className="text-[#a4d007]">✔</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* System Requirements Section */}
          <section className="bg-[#121922] border border-[#233346] rounded-xl p-6 sm:p-8 space-y-6 shadow-md">
            <h2 className="text-xl font-bold text-white border-b border-[#1f2d3e] pb-3">
              Persyaratan Sistem (PC System Requirements)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              {/* Minimum */}
              <div className="bg-[#0b0f15] p-5 rounded-lg border border-[#1f2d3e] space-y-3">
                <span className="text-xs font-bold text-[#66c0f4] uppercase tracking-wider">
                  PERSYARATAN MINIMUM:
                </span>
                <ul className="space-y-2 text-[#8f98a0]">
                  <li>
                    <strong className="text-white block">Sistem Operasi:</strong>
                    {game.systemRequirements.minimum.os}
                  </li>
                  <li>
                    <strong className="text-white block">Prosesor (CPU):</strong>
                    {game.systemRequirements.minimum.processor}
                  </li>
                  <li>
                    <strong className="text-white block">Memori (RAM):</strong>
                    {game.systemRequirements.minimum.memory}
                  </li>
                  <li>
                    <strong className="text-white block">Kartu Grafis (GPU):</strong>
                    {game.systemRequirements.minimum.graphics}
                  </li>
                  <li>
                    <strong className="text-white block">Penyimpanan:</strong>
                    {game.systemRequirements.minimum.storage}
                  </li>
                </ul>
              </div>

              {/* Recommended */}
              <div className="bg-[#0b0f15] p-5 rounded-lg border border-[#1f2d3e] space-y-3">
                <span className="text-xs font-bold text-[#a4d007] uppercase tracking-wider">
                  PERSYARATAN DIREKOMENDASIKAN:
                </span>
                <ul className="space-y-2 text-[#8f98a0]">
                  <li>
                    <strong className="text-white block">Sistem Operasi:</strong>
                    {game.systemRequirements.recommended.os}
                  </li>
                  <li>
                    <strong className="text-white block">Prosesor (CPU):</strong>
                    {game.systemRequirements.recommended.processor}
                  </li>
                  <li>
                    <strong className="text-white block">Memori (RAM):</strong>
                    {game.systemRequirements.recommended.memory}
                  </li>
                  <li>
                    <strong className="text-white block">Kartu Grafis (GPU):</strong>
                    {game.systemRequirements.recommended.graphics}
                  </li>
                  <li>
                    <strong className="text-white block">Penyimpanan:</strong>
                    {game.systemRequirements.recommended.storage}
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Tags & Info Box (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#121922] border border-[#233346] rounded-xl p-6 space-y-4 shadow-md">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Tag Komunitas Populer
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-[#1a2533] text-[#93a6ba] hover:text-white px-2.5 py-1 rounded border border-[#293c52] transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#121922] border border-[#233346] rounded-xl p-6 space-y-4 shadow-md">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Informasi Lisensi
            </h3>
            <ul className="text-xs space-y-2 text-[#8f98a0]">
              <li className="flex items-center space-x-2">
                <span className="text-green-400">✓</span>
                <span>Kunci lisensi digital resmi selamanya</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-400">✓</span>
                <span>Bebas biaya langganan bulanan</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-400">✓</span>
                <span>Dukungan instalasi tanpa batas perangkat</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-400">✓</span>
                <span>Jaminan uang kembali 14 hari penuh</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/support"
                className="text-xs text-[#66c0f4] hover:underline flex items-center space-x-1"
              >
                <span>Pelajari syarat & ketentuan refund</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Other Games */}
      <section className="space-y-6 pt-6 border-t border-[#1f2d3e]">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Rekomendasi Game Lainnya</h2>
          <Link href="/games" className="text-xs text-[#66c0f4] hover:underline">
            Lihat Semua →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherGames.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </section>

      {/* Back to Catalog Button */}
      <div className="pt-6">
        <Link
          href="/games"
          className="inline-flex items-center space-x-2 text-xs bg-[#1a2533] hover:bg-[#233346] text-[#c7d5e0] hover:text-white px-4 py-2.5 rounded-lg border border-[#2d4057] transition-all"
        >
          <ArrowLeftIcon className="w-4 h-4 text-[#66c0f4]" />
          <span>Kembali ke Seluruh Katalog Game</span>
        </Link>
      </div>
    </div>
  );
}
