"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Game, formatRupiah } from "@/data/games";
import { CartIcon, HeartIcon, CheckIcon, SteamDeckIcon, WindowsIcon, MacIcon } from "./Icons";

interface Props {
  game: Game;
}

export default function GameDetailInteractive({ game }: Props) {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [cdKey, setCdKey] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("wallet");
  const [userBalance, setUserBalance] = useState(1250000);

  const allMedia = [game.headerImage, ...game.screenshots];
  const hasDiscount = game.discountPercent > 0;

  const handlePurchase = () => {
    if (userBalance >= game.price) {
      setUserBalance((prev) => prev - game.price);
    }
    // Generate mock Steam game key
    const randomKey = `STM-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
    setCdKey(randomKey);
    setPurchaseSuccess(true);
  };

  const resetModal = () => {
    setCheckoutModalOpen(false);
    setTimeout(() => {
      setPurchaseSuccess(false);
      setCdKey("");
    }, 300);
  };

  return (
    <div className="space-y-8">
      {/* Media and Quick Purchase Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Media Gallery (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          {/* Large Preview */}
          <div
            className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#0a0e14] border border-[#233346] shadow-xl"
            style={{ position: "relative", width: "100%", aspectRatio: "16 / 9" }}
          >
            <Image
              src={allMedia[activeMediaIndex] || game.headerImage}
              alt={`${game.title} preview`}
              width={900}
              height={506}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="w-full h-full object-cover transition-all duration-300"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded text-xs text-white border border-white/10">
              Screenshot {activeMediaIndex + 1} dari {allMedia.length}
            </div>
          </div>

          {/* Thumbnails row */}
          <div className="grid grid-cols-5 gap-2">
            {allMedia.slice(0, 5).map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveMediaIndex(idx)}
                className={`relative aspect-video w-full rounded-md overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                  activeMediaIndex === idx
                    ? "border-[#66c0f4] shadow-[0_0_10px_rgba(102,192,244,0.4)] scale-102"
                    : "border-[#1b2838] opacity-60 hover:opacity-100"
                }`}
                style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", display: "block", padding: 0 }}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  width={180}
                  height={101}
                  sizes="150px"
                  className="w-full h-full object-cover"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Steam Sidebar purchase card (5 cols) */}
        <div className="lg:col-span-5 bg-[#121922] border border-[#233346] rounded-xl p-6 space-y-6 shadow-xl">
          {/* Header tagline & Developer */}
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#8f98a0]">
              <span>Rilis: {game.releaseDate}</span>
              <span>•</span>
              <span className="text-[#66c0f4] font-medium">{game.ratingSentiment}</span>
            </div>
            <p className="text-sm text-[#c7d5e0] mt-3 leading-relaxed">
              {game.shortDescription}
            </p>
          </div>

          {/* Quick Specs meta */}
          <div className="space-y-2 text-xs border-y border-[#1e2a38] py-4">
            <div className="flex justify-between">
              <span className="text-[#8f98a0]">Ulasan Semua:</span>
              <span className="text-[#66c0f4] font-semibold">
                {game.ratingSentiment} ({game.totalReviews.toLocaleString("id-ID")} Ulasan)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8f98a0]">Pengembang:</span>
              <span className="text-white font-medium">{game.developer}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8f98a0]">Penerbit:</span>
              <span className="text-white font-medium">{game.publisher}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-[#8f98a0]">Platform:</span>
              <div className="flex items-center space-x-2 text-gray-300">
                {game.platforms.includes("windows") && (
                  <span className="flex items-center space-x-1 bg-[#1a2533] px-2 py-0.5 rounded border border-[#2b3c50]">
                    <WindowsIcon className="w-3 h-3 text-[#66c0f4]" />
                    <span>PC</span>
                  </span>
                )}
                {game.platforms.includes("mac") && (
                  <span className="flex items-center space-x-1 bg-[#1a2533] px-2 py-0.5 rounded border border-[#2b3c50]">
                    <MacIcon className="w-3 h-3 text-gray-300" />
                    <span>Mac</span>
                  </span>
                )}
                {game.platforms.includes("steamdeck") && (
                  <span className="flex items-center space-x-1 bg-[#1a2533] px-2 py-0.5 rounded border border-[#2b3c50]">
                    <SteamDeckIcon className="w-3 h-3 text-cyan-400" />
                    <span>Deck</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Price Box */}
          <div className="bg-[#0b0f15] p-4 rounded-lg border border-[#202d3e] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#8f98a0] font-semibold">
                Beli {game.title}
              </span>
              <div className="flex items-center space-x-2">
                {hasDiscount && (
                  <span className="bg-[#4c6b22] text-[#a4d007] text-sm font-black px-2 py-1 rounded">
                    -{game.discountPercent}%
                  </span>
                )}
                <div className="text-right">
                  {hasDiscount && (
                    <div className="text-xs text-[#717d8a] line-through">
                      {formatRupiah(game.originalPrice)}
                    </div>
                  )}
                  <div className="text-lg font-bold text-[#a4d007]">
                    {formatRupiah(game.price)}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions: Beli Sekarang & Wishlist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setCheckoutModalOpen(true)}
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-[#5c7e10] to-[#75a015] hover:from-[#6b9313] hover:to-[#88ba18] text-white font-bold py-2.5 px-4 rounded-lg shadow-md transition-all duration-200 active:scale-95 text-xs cursor-pointer"
              >
                <CartIcon className="w-4 h-4" />
                <span>Beli Game Ini</span>
              </button>

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg font-semibold text-xs border transition-all duration-200 active:scale-95 cursor-pointer ${
                  isWishlisted
                    ? "bg-[#253549] text-[#66c0f4] border-[#66c0f4]"
                    : "bg-[#16212e] text-[#c7d5e0] hover:text-white border-[#27384c] hover:bg-[#1e2c3e]"
                }`}
              >
                <HeartIcon
                  className={`w-4 h-4 ${isWishlisted ? "fill-current text-[#66c0f4]" : ""}`}
                />
                <span>{isWishlisted ? "Di Wishlist" : "Ke Wishlist"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Checkout Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#17202d] border border-[#2e425a] rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-6">
            {!purchaseSuccess ? (
              <>
                {/* Modal Header */}
                <div className="flex justify-between items-start border-b border-[#253548] pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">Konfirmasi Pembelian Steam</h3>
                    <p className="text-xs text-[#8f98a0]">
                      Transaksi digital resmi dengan lisensi seumur hidup
                    </p>
                  </div>
                  <button
                    onClick={resetModal}
                    className="text-[#8f98a0] hover:text-white text-lg p-1 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {/* Game summary */}
                <div className="flex items-center space-x-4 bg-[#0e141b] p-3 rounded-xl border border-[#1f2d3e]">
                  <div
                    className="relative w-20 h-12 rounded overflow-hidden flex-shrink-0"
                    style={{ position: "relative", width: "80px", height: "48px" }}
                  >
                    <Image
                      src={game.headerImage}
                      alt={game.title}
                      width={80}
                      height={48}
                      className="w-full h-full object-cover"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">{game.title}</h4>
                    <p className="text-xs text-[#8f98a0]">{game.developer}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#a4d007]">
                      {formatRupiah(game.price)}
                    </span>
                  </div>
                </div>

                {/* Payment selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#c7d5e0]">
                    Pilih Metode Pembayaran:
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => setSelectedPayment("wallet")}
                      className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        selectedPayment === "wallet"
                          ? "bg-[#1e2d40] border-[#66c0f4] text-white"
                          : "bg-[#111822] border-[#253548] text-[#8f98a0] hover:bg-[#16212e]"
                      }`}
                    >
                      <span className="font-bold">Steam Wallet</span>
                      <span className="text-[11px] text-[#a4d007]">
                        Saldo: {formatRupiah(userBalance)}
                      </span>
                    </button>

                    <button
                      onClick={() => setSelectedPayment("qris")}
                      className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        selectedPayment === "qris"
                          ? "bg-[#1e2d40] border-[#66c0f4] text-white"
                          : "bg-[#111822] border-[#253548] text-[#8f98a0] hover:bg-[#16212e]"
                      }`}
                    >
                      <span className="font-bold">QRIS Instant</span>
                      <span className="text-[11px] text-[#8f98a0]">BCA / GoPay / OVO</span>
                    </button>
                  </div>
                </div>

                {/* Total and Guarantee */}
                <div className="bg-[#0e141b]/60 p-3 rounded-lg border border-[#1f2d3e] text-xs space-y-1.5">
                  <div className="flex justify-between text-[#8f98a0]">
                    <span>Subtotal:</span>
                    <span>{formatRupiah(game.originalPrice)}</span>
                  </div>
                  {hasDiscount && (
                    <div className="flex justify-between text-[#a4d007]">
                      <span>Diskon Steam ({game.discountPercent}%):</span>
                      <span>-{formatRupiah(game.originalPrice - game.price)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white font-bold pt-2 border-t border-[#1f2d3e] text-sm">
                    <span>Total Pembayaran:</span>
                    <span className="text-[#a4d007]">{formatRupiah(game.price)}</span>
                  </div>
                </div>

                {/* Modal Buttons */}
                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={resetModal}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-[#223042] hover:bg-[#2c3d52] text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    Batalkan
                  </button>
                  <button
                    onClick={handlePurchase}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#5c7e10] to-[#75a015] hover:from-[#6b9313] hover:to-[#88ba18] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                  >
                    Selesaikan Pembelian
                  </button>
                </div>
              </>
            ) : (
              /* Success screen */
              <div className="text-center py-6 space-y-5">
                <div className="w-16 h-16 bg-[#4c6b22]/30 border-2 border-[#a4d007] rounded-full flex items-center justify-center text-[#a4d007] mx-auto shadow-[0_0_20px_rgba(164,208,7,0.3)]">
                  <CheckIcon className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">Pembelian Berhasil!</h3>
                  <p className="text-xs text-[#8f98a0] mt-1">
                    Game <strong className="text-white">{game.title}</strong> telah resmi ditambahkan ke Steam Library akunmu.
                  </p>
                </div>

                {/* License Key Box */}
                <div className="bg-[#0e141b] p-4 rounded-xl border border-[#233346] text-left space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-[#8f98a0]">
                    Kode Lisensi Steam CD-Key:
                  </span>
                  <div className="font-mono text-sm font-bold text-[#66c0f4] bg-[#16202d] px-3 py-2 rounded border border-[#2a3f5a] select-all flex justify-between items-center">
                    <span>{cdKey}</span>
                    <span className="text-[10px] text-green-400 font-sans font-normal">Aktif</span>
                  </div>
                  <p className="text-[11px] text-[#717d8a]">
                    Game dapat langsung diunduh melalui Steam Client desktop Anda.
                  </p>
                </div>

                <button
                  onClick={resetModal}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#223042] hover:bg-[#2c3d52] text-white text-xs font-semibold transition-all cursor-pointer"
                >
                  Tutup & Lanjutkan Menjelajah
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
