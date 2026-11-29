import React from "react";
import { getAllGames } from "@/data/games";
import GameCatalogInteractive from "@/components/GameCatalogInteractive";

export default function GamesCatalogPage() {
  const games = getAllGames();

  return (
    <div className="space-y-8">
      {/* Catalog Title Section */}
      <div className="border-b border-[#1f2d3e] pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Eksplorasi Katalog Game Digital
        </h1>
        <p className="text-xs sm:text-sm text-[#8f98a0] mt-1">
          Gunakan filter pencarian instan di bawah ini untuk menyaring game berdasarkan genre, diskon spesial, maupun harga.
        </p>
      </div>

      {/* Interactive Catalog Component (Client Component) */}
      <GameCatalogInteractive initialGames={games} />
    </div>
  );
}
