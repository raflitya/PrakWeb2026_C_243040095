import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Game, formatRupiah } from "@/data/games";
import { WindowsIcon, MacIcon, SteamDeckIcon } from "./Icons";

interface GameCardProps {
  game: Game;
  featured?: boolean;
}

export default function GameCard({ game }: GameCardProps) {
  const hasDiscount = game.discountPercent > 0;

  return (
    <Link
      href={`/games/${game.id}`}
      className="group relative flex flex-col bg-[#16202d] hover:bg-[#1f2c3e] border border-[#233346] hover:border-[#385170] rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      {/* Cover/Thumbnail Image with explicit aspect ratio */}
      <div
        className="relative aspect-video w-full overflow-hidden bg-[#0e141b]"
        style={{ position: "relative", width: "100%", aspectRatio: "16 / 9" }}
      >
        <Image
          src={game.headerImage}
          alt={game.title}
          width={600}
          height={338}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />

        {/* Top platform icons */}
        <div className="absolute top-2 right-2 flex items-center space-x-1.5 bg-[#0e141b]/80 backdrop-blur-sm px-2 py-1 rounded text-gray-300 text-xs border border-white/10">
          {game.platforms.includes("windows") && <WindowsIcon className="w-3.5 h-3.5 text-gray-300" />}
          {game.platforms.includes("mac") && <MacIcon className="w-3.5 h-3.5 text-gray-300" />}
          {game.platforms.includes("steamdeck") && <SteamDeckIcon className="w-3.5 h-3.5 text-blue-400" />}
        </div>

        {/* Rating sentiment ribbon */}
        <div className="absolute bottom-2 left-2">
          <span className="text-[11px] font-semibold bg-[#0e141b]/90 text-[#66c0f4] px-2 py-0.5 rounded border border-[#2a3f5a]">
            {game.ratingSentiment}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 justify-between space-y-3">
        <div>
          <h3 className="text-base font-bold text-white group-hover:text-[#66c0f4] transition-colors line-clamp-1">
            {game.title}
          </h3>
          <p className="text-xs text-[#8f98a0] mt-1 line-clamp-2 leading-relaxed">
            {game.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {game.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium bg-[#1e2a38] text-[#93a6ba] px-2 py-0.5 rounded border border-[#2b3a4c]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Discount Bar (Authentic Steam style) */}
        <div className="pt-3 border-t border-[#202d3e] flex items-center justify-between">
          <span className="text-[11px] text-[#8f98a0]">
            Rilis: {game.releaseDate}
          </span>

          <div className="flex items-center space-x-1">
            {hasDiscount ? (
              <>
                <span className="bg-[#4c6b22] text-[#a4d007] text-xs font-black px-1.5 py-0.5 rounded">
                  -{game.discountPercent}%
                </span>
                <div className="flex flex-col text-right">
                  <span className="text-[10px] text-[#717d8a] line-through leading-none">
                    {formatRupiah(game.originalPrice)}
                  </span>
                  <span className="text-xs font-bold text-[#a4d007] leading-tight">
                    {formatRupiah(game.price)}
                  </span>
                </div>
              </>
            ) : (
              <span className="text-xs font-bold text-white bg-[#223144] px-2 py-1 rounded border border-[#2d4057]">
                {formatRupiah(game.price)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
