import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SteamLogo } from "@/components/Icons";

export const metadata = {
  title: "Berita & Pembaruan Komunitas — STEAMPLAY Store",
  description:
    "Kabar terbaru seputar rilis game, update patch, diskon musiman, dan berita komunitas Steam.",
};

export default function NewsPage() {
  const newsArticles = [
    {
      id: "steam-sale-2026",
      title: "Steam Summer Sale 2026: Diskon Hingga 85% Dimulai Pekan Depan",
      date: "28 November 2026",
      category: "Acara Diskon",
      summary:
        "Valve resmi mengumumkan tanggal Steam Summer Sale tahun ini. Ribuan judul game PC kelas AAA dan game indie akan mendapatkan potongan harga terbesar sepanjang tahun.",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
      gameLink: "/games",
      gameTitle: "Jelajahi Penawaran",
    },
    {
      id: "elden-ring-milestone",
      title: "ELDEN RING Menembus 28 Juta Kopi Terjual di Seluruh Dunia",
      date: "25 November 2026",
      category: "Rekor Penjualan",
      summary:
        "Bandai Namco dan FromSoftware merayakan kesuksesan luar biasa dari ekspansi Shadow of the Erdtree yang berhasil mempertahankan ulasan Sangat Positif di Steam.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
      gameLink: "/games/elden-ring",
      gameTitle: "Lihat ELDEN RING",
    },
    {
      id: "wukong-dlc",
      title: "Black Myth: Wukong Rilis Patch Optimasi Terbaru untuk PC Mid-Range",
      date: "20 November 2026",
      category: "Pembaruan Patch",
      summary:
        "Game Science menghadirkan peningkatan performa framerate hingga 25% pada kartu grafis kelas menengah serta perbaikan kontrol respon pada boss fight.",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
      gameLink: "/games/black-myth-wukong",
      gameTitle: "Lihat Black Myth: Wukong",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="border-b border-[#1f2d3e] pb-8 space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs text-[#66c0f4] uppercase tracking-wider font-semibold">
          <SteamLogo className="w-4 h-4" />
          <span>Berita Resmi Steam Community</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Warta & Berita Game Terkini
        </h1>
        <p className="text-sm text-[#8f98a0] max-w-2xl leading-relaxed">
          Ikuti perkembangan terbaru industri game, catatan pembaruan patch, dan jadwal festival diskon musiman di STEAMPLAY Store.
        </p>
      </div>

      {/* News Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {newsArticles.map((article) => (
          <article
            key={article.id}
            className="flex flex-col bg-[#121922] border border-[#233346] hover:border-[#385170] rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div
              className="relative aspect-video w-full bg-[#0e141b] overflow-hidden"
              style={{ position: "relative", width: "100%", aspectRatio: "16 / 9" }}
            >
              <Image
                src={article.image}
                alt={article.title}
                width={600}
                height={338}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="w-full h-full object-cover"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div className="absolute top-3 left-3 bg-[#0b0f15]/80 backdrop-blur-sm text-[#66c0f4] text-[11px] font-bold px-2.5 py-0.5 rounded border border-[#26374a]">
                {article.category}
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] text-[#8f98a0]">{article.date}</span>
                <h2 className="text-base font-bold text-white leading-snug hover:text-[#66c0f4] transition-colors">
                  {article.title}
                </h2>
                <p className="text-xs text-[#8f98a0] leading-relaxed line-clamp-3">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1e2a38]">
                <Link
                  href={article.gameLink}
                  className="text-xs text-[#66c0f4] hover:text-[#78cbf7] font-semibold flex items-center space-x-1"
                >
                  <span>{article.gameTitle}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
