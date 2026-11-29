import React from "react";
import Link from "next/link";
import { SteamLogo, SearchIcon } from "@/components/Icons";

export default function GameNotFound() {
  return (
    <div className="bg-[#121922] border border-[#233346] rounded-2xl p-8 sm:p-12 text-center space-y-6 max-w-2xl mx-auto my-12 shadow-2xl">
      <div className="w-20 h-20 bg-[#1b2838] border-2 border-[#2c4056] rounded-full flex items-center justify-center text-[#66c0f4] mx-auto shadow-inner">
        <SteamLogo className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-mono text-[#66c0f4] tracking-widest uppercase">
          ERROR 404 — GAME NOT FOUND
        </span>
        <h2 className="text-2xl font-black text-white">
          Game Tidak Ditemukan di Katalog Steam
        </h2>
        <p className="text-xs sm:text-sm text-[#8f98a0] max-w-md mx-auto leading-relaxed">
          ID game yang Anda tuju tidak tercatat di basis data kami, atau lisensi game tersebut sudah tidak lagi dipublikasikan.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
        <Link
          href="/games"
          className="inline-flex items-center justify-center space-x-2 bg-[#66c0f4] hover:bg-[#78cbf7] text-[#0b0f15] font-bold text-xs py-2.5 px-6 rounded-lg transition-all shadow-md"
        >
          <SearchIcon className="w-4 h-4" />
          <span>Buka Katalog Game Tersedia</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center space-x-2 bg-[#1b2838] hover:bg-[#25364b] text-white text-xs font-semibold py-2.5 px-6 rounded-lg border border-[#2e435c] transition-all"
        >
          <span>Kembali ke Beranda Utama</span>
        </Link>
      </div>
    </div>
  );
}
