import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllGames, getSpecialOfferGames, formatRupiah } from "@/data/games";
import GameCard from "@/components/GameCard";
import { SteamLogo, SearchIcon, ShieldCheckIcon, CartIcon, StarIcon } from "@/components/Icons";

export default function HomePage() {
  const allGames = getAllGames();
  const specialOffers = getSpecialOfferGames();
  const heroGame = allGames[0]; // Cyberpunk 2077

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Showcase Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#131d2a] via-[#0f1722] to-[#0b0f15] border-b border-[#1f2d3e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Hero Text */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-[#1b2838] border border-[#2d4057] px-3 py-1 rounded-full text-xs text-[#66c0f4]">
                <span className="w-2 h-2 rounded-full bg-[#66c0f4] animate-pulse" />
                <span className="font-semibold tracking-wide uppercase">
                  Sorotan Utama Pekan Ini
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  Jelajahi Dunia Gaming Tanpa Batas
                </h1>
                <p className="text-sm sm:text-base text-[#8f98a0] leading-relaxed">
                  Platform jual beli game PC digital resmi dengan ribuan judul game terbaik, diskon akhir pekan hingga 75%, dan sistem pengembalian dana 14 hari terpercaya.
                </p>
              </div>

              {/* Featured Game Card Mini */}
              <div className="bg-[#141e2b] border border-[#27394e] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#66c0f4] font-semibold uppercase">
                    Rekomendasi Spesial
                  </span>
                  <span className="bg-[#4c6b22] text-[#a4d007] text-xs font-black px-2 py-0.5 rounded">
                    -{heroGame.discountPercent}% DISKON
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white">{heroGame.title}</h2>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-xs text-[#717d8a] line-through">
                      {formatRupiah(heroGame.originalPrice)}
                    </span>
                    <span className="text-base font-bold text-[#a4d007]">
                      {formatRupiah(heroGame.price)}
                    </span>
                  </div>
                  <Link
                    href={`/games/${heroGame.id}`}
                    className="text-xs bg-[#66c0f4] hover:bg-[#78cbf7] text-[#0b0f15] font-bold px-4 py-2 rounded-lg transition-all"
                  >
                    Beli Game ↗
                  </Link>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/games"
                  className="flex items-center space-x-2 bg-gradient-to-r from-[#2a475e] to-[#1e3245] hover:from-[#355875] hover:to-[#28435d] text-white font-bold text-sm px-6 py-3 rounded-lg border border-[#436584] shadow-md transition-all"
                >
                  <SearchIcon className="w-4 h-4 text-[#66c0f4]" />
                  <span>Jelajahi Semua Game</span>
                </Link>

                <Link
                  href="/about"
                  className="flex items-center space-x-2 bg-[#16202d] hover:bg-[#1d2a3c] text-[#c7d5e0] hover:text-white font-semibold text-sm px-6 py-3 rounded-lg border border-[#27384c] transition-all"
                >
                  <span>Tentang Platform</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-6">
              <Link
                href={`/games/${heroGame.id}`}
                className="group relative block aspect-video w-full rounded-2xl overflow-hidden border-2 border-[#2b3c50] shadow-2xl transition-all duration-300 hover:border-[#66c0f4]"
                style={{ position: "relative", width: "100%", aspectRatio: "16 / 9" }}
              >
                <Image
                  src={heroGame.headerImage}
                  alt={heroGame.title}
                  width={800}
                  height={450}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f15] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <span className="text-[11px] font-bold text-[#66c0f4] uppercase tracking-wider">
                      Klik untuk melihat detail & ulasan
                    </span>
                    <h3 className="text-xl font-black text-white">{heroGame.title}</h3>
                  </div>
                  <div className="bg-[#4c6b22] text-[#a4d007] text-sm font-black px-2.5 py-1 rounded">
                    -{heroGame.discountPercent}%
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-2 border-b border-[#1f2d3e] pb-4">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#a4d007] font-bold uppercase tracking-wider">
              <span>★</span>
              <span>PENAWARAN KHUSUS</span>
            </div>
            <h2 className="text-2xl font-bold text-white mt-1">Diskon Spesial Akhir Pekan</h2>
          </div>
          <Link
            href="/games"
            className="text-xs text-[#66c0f4] hover:underline font-semibold flex items-center space-x-1"
          >
            <span>Lihat Semua Penawaran</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialOffers.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-[#1f2d3e] pb-4">
          <h2 className="text-2xl font-bold text-white">Jelajahi Berdasarkan Kategori Game</h2>
          <p className="text-xs text-[#8f98a0] mt-1">
            Temukan petualangan berikutnya sesuai genre favoritmu.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
          {[
            { name: "RPG", icon: "⚔️", count: "1,240+ Game" },
            { name: "Aksi", icon: "💥", count: "2,500+ Game" },
            { name: "Dunia Terbuka", icon: "🌍", count: "890+ Game" },
            { name: "Souls-like", icon: "🔥", count: "340+ Game" },
            { name: "Indie", icon: "🎨", count: "4,120+ Game" },
            { name: "Metroidvania", icon: "🗺️", count: "410+ Game" },
          ].map((cat) => (
            <Link
              key={cat.name}
              href="/games"
              className="bg-[#131c27] hover:bg-[#1a2736] border border-[#223143] hover:border-[#3a526f] p-4 rounded-xl space-y-2 transition-all duration-200 group shadow-sm"
            >
              <div className="text-3xl group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#66c0f4]">
                {cat.name}
              </h3>
              <p className="text-[11px] text-[#8f98a0]">{cat.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Sellers / All Games Grid Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-end border-b border-[#1f2d3e] pb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Daftar Game Terlaris (Top Sellers)</h2>
            <p className="text-xs text-[#8f98a0] mt-1">
              Koleksi game dengan rating pengguna tertinggi di Steam.
            </p>
          </div>
          <Link
            href="/games"
            className="text-xs text-[#66c0f4] hover:underline font-semibold"
          >
            Buka Katalog Lengkap →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allGames.slice(0, 8).map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#141e2b] via-[#101822] to-[#141e2b] border border-[#243549] rounded-2xl p-8 md:p-10 shadow-lg text-center space-y-4">
          <div className="inline-flex p-3 rounded-full bg-[#1b2838] text-[#66c0f4] border border-[#2d4057]">
            <SteamLogo className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">
            Bergabunglah dengan Jutaan Pemain di Seluruh Dunia
          </h2>
          <p className="text-xs sm:text-sm text-[#8f98a0] max-w-2xl mx-auto leading-relaxed">
            Dapatkan akses langsung ke ribuan judul game, nikmati fitur penyimpanan awan (Steam Cloud), diskon rutin setiap musim, dan jaminan keamanan akun maksimal dengan autentikator Steam Guard.
          </p>
          <div className="pt-2">
            <Link
              href="/games"
              className="inline-flex items-center space-x-2 bg-[#66c0f4] hover:bg-[#78cbf7] text-[#0b0f15] font-black text-xs py-3 px-8 rounded-lg shadow-md transition-all duration-200"
            >
              <CartIcon className="w-4 h-4" />
              <span>Mulai Belanja Game Sekarang</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
