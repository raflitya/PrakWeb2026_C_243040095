import React from "react";
import Link from "next/link";
import { SteamLogo, SearchIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full bg-[#121922] border border-[#233346] rounded-2xl p-8 text-center space-y-6 shadow-2xl">
        {/* Steam 404 badge icon */}
        <div className="relative mx-auto w-24 h-24 rounded-full bg-[#1a2533] border-2 border-[#2b3d52] flex items-center justify-center text-[#66c0f4] shadow-inner">
          <SteamLogo className="w-12 h-12 opacity-80" />
          <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[11px] font-black px-2 py-0.5 rounded-full shadow">
            404
          </span>
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-mono tracking-widest text-[#66c0f4]">
            STEAM STORE ERROR // KODE STATUS 404
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Game atau Halaman Tidak Ditemukan
          </h1>
          <p className="text-xs sm:text-sm text-[#8f98a0] leading-relaxed max-w-md mx-auto">
            Maaf, konten game yang Anda minta tidak terdaftar di database server Steam atau mungkin telah dipindahkan ke direktori lain.
          </p>
        </div>

        {/* Suggestion list */}
        <div className="bg-[#0b0f15] p-4 rounded-xl border border-[#1e2a38] text-xs text-left text-[#8f98a0] space-y-2">
          <span className="text-white font-semibold">Kemungkinan penyebab:</span>
          <ul className="list-disc list-inside space-y-1 text-[11px]">
            <li>ID atau URL rute game salah ketik di peramban.</li>
            <li>Item belum rilis di regional Indonesia atau sedang dalam masa pemeliharaan server.</li>
            <li>Tautan eksternal yang Anda ikuti sudah kedaluwarsa.</li>
          </ul>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/games"
            className="flex items-center justify-center space-x-2 bg-[#66c0f4] hover:bg-[#78cbf7] text-[#0b0f15] font-bold text-xs py-2.5 px-5 rounded-lg transition-all shadow-md"
          >
            <SearchIcon className="w-4 h-4" />
            <span>Kembali ke Katalog Game</span>
          </Link>

          <Link
            href="/"
            className="flex items-center justify-center space-x-2 bg-[#223042] hover:bg-[#2c3d52] text-white font-semibold text-xs py-2.5 px-5 rounded-lg transition-all border border-[#344860]"
          >
            <span>Buka Beranda Utama</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
