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

  // Extract unique genre categories from the genre string (e.g. "RPG / Action" → ["RPG", "Action"])
  const genres = useMemo(() => {
    const set = new Set<string>();
    initialGames.forEach((g) => {
      g.genre.split("/").forEach((part) => set.add(part.trim()));
    });
    return ["Semua", ...Array.from(set)];
  }, [initialGames]);

  // Filter and sort games
  const filteredGames = useMemo(() => {
    return initialGames
      .filter((game) => {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          game.title.toLowerCase().includes(q) ||
          game.developer.toLowerCase().includes(q) ||
          game.genre.toLowerCase().includes(q);

        const matchesGenre =
          selectedGenre === "Semua" || game.genre.includes(selectedGenre);

        return matchesSearch && matchesGenre;
      })
      .sort((a, b) => {
        if (selectedSort === "price-asc") return a.price - b.price;
        if (selectedSort === "price-desc") return b.price - a.price;
        if (selectedSort === "rating") return b.rating - a.rating;
        return 0; // default: featured
      });
  }, [initialGames, searchQuery, selectedGenre, selectedSort]);

  return (
    <div className="space-y-6">
      {/* Search and Filters Toolbar */}
      <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-700 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search bar */}
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan judul, developer, atau genre..."
              className="w-full pl-10 pr-4 py-2 bg-black text-white placeholder-zinc-500 text-sm rounded-lg border border-zinc-700 focus:outline-none focus:border-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="bg-black text-zinc-300 text-xs font-semibold py-2 px-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-white"
          >
            <option value="featured">Urutkan: Unggulan</option>
            <option value="rating">Rating Tertinggi</option>
            <option value="price-asc">Harga: Termurah</option>
            <option value="price-desc">Harga: Termahal</option>
          </select>
        </div>

        {/* Genre Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1 text-xs">
          <span className="text-zinc-400 font-medium whitespace-nowrap">Filter Genre:</span>
          {genres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1 rounded-md font-semibold whitespace-nowrap transition-all duration-150 ${
                  active
                    ? "bg-white text-black"
                    : "bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 border border-zinc-600"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Count */}
      <div className="flex justify-between items-center text-xs text-zinc-400 px-1">
        <span>
          Menampilkan <strong className="text-white">{filteredGames.length}</strong> dari {initialGames.length} game
        </span>
        {(searchQuery || selectedGenre !== "Semua") && (
          <button
            onClick={() => { setSearchQuery(""); setSelectedGenre("Semua"); }}
            className="text-white hover:underline"
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Grid of Game Cards */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-12 text-center space-y-3">
          <div className="text-4xl">🎮</div>
          <h3 className="text-base font-bold text-white">Tidak Ada Game Ditemukan</h3>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto">
            Tidak ada game dengan kata kunci &apos;{searchQuery}&apos; pada genre &apos;{selectedGenre}&apos;.
          </p>
          <button
            onClick={() => { setSearchQuery(""); setSelectedGenre("Semua"); }}
            className="text-xs bg-zinc-800 text-white px-4 py-2 rounded-md hover:bg-zinc-700 transition-all font-semibold"
          >
            Tampilkan Semua Game
          </button>
        </div>
      )}
    </div>
  );
}
