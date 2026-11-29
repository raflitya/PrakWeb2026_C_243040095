import React from "react";
import Link from "next/link";
import { SteamLogo, SearchIcon } from "@/components/Icons";

export const metadata = {
  title: "Katalog Game — STEAMPLAY Store",
  description:
    "Jelajahi seluruh daftar game PC digital terbaik dengan diskon harga spesial di STEAMPLAY Store.",
};

export default function GamesNestedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0b0f15]">
      {/* Nested Layout Sub-Header: Steam Store Sub-bar */}
      <div className="bg-gradient-to-r from-[#111923] via-[#141f2c] to-[#111923] border-b border-[#213244] shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Title & Badge */}
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-[#1a2533] text-[#66c0f4] border border-[#2b3c50]">
                <SteamLogo className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-white font-bold text-sm sm:text-base tracking-wide">
                    KATALOG RESMI STEAM
                  </span>
                  <span className="bg-[#4c6b22] text-[#a4d007] text-[10px] font-bold px-2 py-0.5 rounded">
                    TERVERIFIKASI
                  </span>
                </div>
                <p className="text-xs text-[#8f98a0]">
                  Jelajahi, bandingkan spesifikasi PC, dan beli lisensi game asli
                </p>
              </div>
            </div>

            {/* Sub-navigation links within Nested Layout */}
            <div className="flex items-center space-x-2 text-xs">
              <Link
                href="/games"
                className="bg-[#1b2838] hover:bg-[#233346] text-[#66c0f4] hover:text-white px-3 py-1.5 rounded-md font-semibold border border-[#2f4258] transition-all"
              >
                Semua Game
              </Link>
              <Link
                href="/support"
                className="bg-[#141d27] hover:bg-[#1f2b38] text-[#8f98a0] hover:text-white px-3 py-1.5 rounded-md transition-all border border-[#233140]"
              >
                Kebijakan Refund
              </Link>
              <Link
                href="/about"
                className="bg-[#141d27] hover:bg-[#1f2b38] text-[#8f98a0] hover:text-white px-3 py-1.5 rounded-md transition-all border border-[#233140]"
              >
                Info Pengembang
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Nested Layout Main Body rendering the page */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
    </div>
  );
}
