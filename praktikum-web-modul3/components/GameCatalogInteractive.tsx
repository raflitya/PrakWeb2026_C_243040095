"use client";

import React, { useState, useMemo } from "react";
import { Game } from "@/data/games";
import GameCard from "./GameCard";
import { SearchIcon } from "./Icons";

interface Props {
  initialGames: Game[];
}

export default function GameCatalogInteractive({ initialGames }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Semua");
  const [selectedSort, setSelectedSort] = useState("featured");
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  // Extract unique genres
  const genres = useMemo(() => {
    const set = new Set<string>();
    initialGames.forEach((g) => g.genres.forEach((genre) => set.add(genre)));
    return ["Semua", ...Array.from(set)];
  }, [initialGames]);

  // Filter and sort games
  const filteredGames = useMemo(() => {
    return initialGames
      .filter((game) => {
        // Search query
        const matchesSearch =
          game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          game.developer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          game.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

        // Genre filter
        const matchesGenre =
          selectedGenre === "Semua" || game.genres.includes(selectedGenre);

        // Discount filter
        const matchesDiscount = !onlyDiscount || game.discountPercent > 0;

        return matchesSearch && matchesGenre && matchesDiscount;
      })
      .sort((a, b) => {
        if (selectedSort === "price-asc") return a.price - b.price;
        if (selectedSort === "price-desc") return b.price - a.price;
        if (selectedSort === "discount") return b.discountPercent - a.discountPercent;
        if (selectedSort === "rating") return b.ratingScore - a.ratingScore;
        return 0; // default featured
      });
  }, [initialGames, searchQuery, selectedGenre, selectedSort, onlyDiscount]);

  return (
    <div className="space-y-6">
      {/* Search and Filters Toolbar */}
      <div className="bg-[#121922] p-4 rounded-xl border border-[#233346] shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search bar */}
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8f98a0]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan judul game, developer, atau tag (misal: RPG, Cyberpunk, Souls)..."
              className="w-full pl-10 pr-4 py-2 bg-[#0e141b] text-white placeholder-[#687687] text-sm rounded-lg border border-[#26374a] focus:outline-none focus:border-[#66c0f4] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8f98a0] hover:text-white"
              >
                ✕ Hapus
              </button>
            )}
          </div>

          {/* Sort dropdown and discount toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center space-x-2 text-xs text-[#c7d5e0] cursor-pointer bg-[#182330] px-3 py-2 rounded-lg border border-[#2b3c50] select-none hover:bg-[#1e2c3e]">
              <input
                type="checkbox"
                checked={onlyDiscount}
                onChange={(e) => setOnlyDiscount(e.target.checked)}
                className="rounded accent-[#a4d007]"
              />
              <span className="font-semibold text-[#a4d007]">Hanya Diskon Spesial</span>
            </label>

            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="bg-[#0e141b] text-[#c7d5e0] text-xs font-semibold py-2 px-3 rounded-lg border border-[#26374a] focus:outline-none focus:border-[#66c0f4]"
            >
              <option value="featured">Urutkan: Unggulan Steam</option>
              <option value="discount">Diskon Tertinggi</option>
              <option value="rating">Rating Pengguna Tertinggi</option>
              <option value="price-asc">Harga: Termurah ke Termahal</option>
              <option value="price-desc">Harga: Termahal ke Termurah</option>
            </select>
          </div>
        </div>

        {/* Genre Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1 text-xs">
          <span className="text-[#8f98a0] font-medium whitespace-nowrap">Filter Genre:</span>
          {genres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1 rounded-md font-semibold whitespace-nowrap transition-all duration-150 ${
                  active
                    ? "bg-[#66c0f4] text-[#0b0f15] shadow-sm font-bold"
                    : "bg-[#182330] text-[#93a6ba] hover:text-white hover:bg-[#202e3f] border border-[#28394d]"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Count Status Bar */}
      <div className="flex justify-between items-center text-xs text-[#8f98a0] px-1">
        <span>
          Menampilkan <strong className="text-white">{filteredGames.length}</strong> dari {initialGames.length} game yang terdaftar
        </span>
        {(searchQuery || selectedGenre !== "Semua" || onlyDiscount) && (
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedGenre("Semua");
              setOnlyDiscount(false);
            }}
            className="text-[#66c0f4] hover:underline"
          >
            Reset Semua Filter
          </button>
        )}
      </div>

      {/* Grid of Game Cards */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="bg-[#121922] border border-[#233346] rounded-xl p-12 text-center space-y-3">
          <div className="text-4xl">🎮</div>
          <h3 className="text-base font-bold text-white">Tidak Ada Game yang Cocok</h3>
          <p className="text-xs text-[#8f98a0] max-w-sm mx-auto">
            Tidak ditemukan game dengan kata kunci &apos;{searchQuery}&apos; pada genre &apos;{selectedGenre}&apos;. Silakan ubah filter pencarianmu.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedGenre("Semua");
              setOnlyDiscount(false);
            }}
            className="text-xs bg-[#223042] text-white px-4 py-2 rounded-md hover:bg-[#2e4057] transition-all font-semibold"
          >
            Tampilkan Semua Game
          </button>
        </div>
      )}
    </div>
  );
}
