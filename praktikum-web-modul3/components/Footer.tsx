import React from "react";
import Link from "next/link";
import { SteamLogo, ShieldCheckIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-[#0e141b] border-t border-[#1e2a38] text-[#8f98a0] text-sm mt-auto">
      {/* Upper features strip */}
      <div className="bg-[#121922] py-8 border-b border-[#1b2838]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded bg-[#1a2533] text-[#66c0f4] border border-[#2b3c50]">
              <ShieldCheckIcon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Transaksi Aman & Terenkripsi</h4>
              <p className="text-xs text-[#8f98a0] mt-1">
                Didukung autentikasi Steam Guard 2FA & verifikasi pembayaran instan.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded bg-[#1a2533] text-[#a4d007] border border-[#2b3c50]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Kebijakan Refund Fleksibel</h4>
              <p className="text-xs text-[#8f98a0] mt-1">
                Jaminan pengembalian dana penuh dalam waktu 14 hari atau 2 jam bermain.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded bg-[#1a2533] text-[#66c0f4] border border-[#2b3c50]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Unduhan Berkecepatan Tinggi</h4>
              <p className="text-xs text-[#8f98a0] mt-1">
                Server Content Delivery Network (CDN) global tercepat di Indonesia.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded bg-[#1a2533] text-[#f59e0b] border border-[#2b3c50]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Komunitas Jutaan Gamer</h4>
              <p className="text-xs text-[#8f98a0] mt-1">
                Forum diskusi, ulasan pengguna transparan, panduan, dan Steam Workshop.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Project Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded bg-[#1b2838] flex items-center justify-center text-[#66c0f4] border border-[#2a3f5a]">
                <SteamLogo className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-wider">
                STEAM<span className="text-[#66c0f4]">PLAY</span> STORE
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#8f98a0] max-w-md">
              Proyek aplikasi web mandiri katalog & pembelian game bertema Steam Store.
              Dibangun menggunakan arsitektur modern Next.js 16 App Router, React Server Components,
              Active Navigation, Nested Layouts, dan Dynamic Routes berstandar rubrik penilaian terbaik.
            </p>
            <div className="p-3 rounded-lg bg-[#141d28] border border-[#233346] text-xs">
              <span className="text-white font-semibold">Identitas Mahasiswa:</span>
              <p className="text-[#c7d5e0] mt-0.5">
                <strong>Rafli Tya Rahman (Raflitya)</strong> — NIM: <strong>243040095</strong> (Kelas C)
              </p>
              <p className="text-[#8f98a0]">
                Tugas Praktikum Pemrograman Web 2026 • Universitas Pasundan
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-3 uppercase tracking-wider">
              Navigasi Halaman
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-[#66c0f4] transition-colors">
                  Beranda Store
                </Link>
              </li>
              <li>
                <Link href="/games" className="hover:text-[#66c0f4] transition-colors">
                  Katalog Semua Game
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#66c0f4] transition-colors">
                  Tentang Platform & Pengembang
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-[#66c0f4] transition-colors">
                  Pusat Bantuan & Refund
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#66c0f4] transition-colors">
                  Berita & Pembaruan Komunitas
                </Link>
              </li>
            </ul>
          </div>

          {/* Steam Legal & Repositori */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-3 uppercase tracking-wider">
              Tautan Proyek
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://github.com/raflitya/PrakWeb2026_C_243040095"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#66c0f4] hover:underline flex items-center space-x-1"
                >
                  <span>GitHub: PrakWeb2026_C_243040095</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <Link href="/games/cyberpunk-2077" className="hover:text-[#66c0f4] transition-colors">
                  Detail: Cyberpunk 2077
                </Link>
              </li>
              <li>
                <Link href="/games/elden-ring" className="hover:text-[#66c0f4] transition-colors">
                  Detail: ELDEN RING
                </Link>
              </li>
              <li>
                <Link href="/games/black-myth-wukong" className="hover:text-[#66c0f4] transition-colors">
                  Detail: Black Myth: Wukong
                </Link>
              </li>
              <li>
                <Link href="/games/game-tidak-ada" className="hover:text-[#66c0f4] transition-colors text-amber-400/80">
                  Uji Halaman 404 Not Found ↗
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright notice */}
        <div className="pt-8 mt-8 border-t border-[#1b2838] flex flex-col sm:flex-row justify-between items-center text-xs text-[#626d78] gap-4">
          <p>
            © 2026 STEAMPLAY Store. Dibuat untuk tujuan edukasi & penilaian Praktikum Pemrograman Web. Seluruh merek dagang dan gambar game merupakan hak cipta penerbit masing-masing.
          </p>
          <div className="flex space-x-4">
            <span className="text-[#8f98a0]">Next.js 16 App Router</span>
            <span>•</span>
            <span className="text-[#8f98a0]">Tailwind CSS</span>
            <span>•</span>
            <span className="text-[#8f98a0]">React 19</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
