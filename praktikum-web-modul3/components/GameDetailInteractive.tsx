"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Game, formatRupiah } from "@/data/games";
import { CartIcon, HeartIcon, CheckIcon, StarIcon } from "./Icons";

interface Props {
  game: Game;
}

export default function GameDetailInteractive({ game }: Props) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [cdKey, setCdKey] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("wallet");
  const [userBalance, setUserBalance] = useState(1250000);

  const handlePurchase = () => {
    if (selectedPayment === "wallet" && userBalance >= game.price) {
      setUserBalance((prev) => prev - game.price);
    }
    // Generate mock game license key
    const randomKey = `GAME-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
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

  // Rating label
  const ratingLabel =
    game.rating >= 4.8 ? "Sangat Positif" :
    game.rating >= 4.5 ? "Positif" :
    game.rating >= 4.0 ? "Cukup Positif" : "Beragam";

  return (
    <div className="space-y-8">
      {/* Media and Quick Purchase Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Game Cover Image */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative w-full rounded-xl overflow-hidden bg-zinc-900 border border-zinc-700 shadow-xl">
            <Image
              src={game.image}
              alt={`${game.title} cover`}
              width={900}
              height={506}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="w-full object-cover"
              style={{ width: "100%", display: "block" }}
            />
          </div>

          {/* Rating bar */}
          <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <StarIcon className="w-5 h-5 text-white" />
              <span className="text-2xl font-bold text-white">{game.rating}</span>
              <span className="text-sm text-zinc-400">/ 5.0</span>
            </div>
            <span className="text-sm font-semibold text-white bg-zinc-700 px-3 py-1 rounded-md">
              {ratingLabel}
            </span>
          </div>
        </div>

        {/* Right: Purchase sidebar */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-700 rounded-xl p-6 space-y-6 shadow-xl">
          {/* Meta info */}
          <div>
            <div className="flex items-center space-x-2 text-xs text-zinc-400 mb-3">
              <span>Rilis: {game.releaseYear}</span>
              <span>•</span>
              <span className="text-white font-medium">{game.genre}</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {game.description}
            </p>
          </div>

          {/* Quick specs */}
          <div className="space-y-2 text-xs border-y border-zinc-700 py-4">
            <div className="flex justify-between">
              <span className="text-zinc-400">Pengembang:</span>
              <span className="text-white font-medium">{game.developer}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Rating:</span>
              <span className="text-white font-semibold flex items-center gap-1">
                <StarIcon className="w-3 h-3" /> {game.rating} / 5 — {ratingLabel}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Genre:</span>
              <span className="text-white font-medium">{game.genre}</span>
            </div>
          </div>

          {/* Price Box */}
          <div className="bg-black p-4 rounded-lg border border-zinc-700 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                Beli {game.title}
              </span>
              <div className="text-lg font-bold text-white">
                {formatRupiah(game.price)}
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setCheckoutModalOpen(true)}
                className="flex items-center justify-center space-x-2 bg-white hover:bg-zinc-200 text-black font-bold py-2.5 px-4 rounded-lg shadow-md transition-all duration-200 active:scale-95 text-xs cursor-pointer"
              >
                <CartIcon className="w-4 h-4" />
                <span>Beli Sekarang</span>
              </button>

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg font-semibold text-xs border transition-all duration-200 active:scale-95 cursor-pointer ${
                  isWishlisted
                    ? "bg-white text-black border-white"
                    : "bg-zinc-800 text-zinc-300 hover:text-white border-zinc-600 hover:bg-zinc-700"
                }`}
              >
                <HeartIcon
                  className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
                />
                <span>{isWishlisted ? "Di Wishlist" : "Ke Wishlist"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-6">
            {!purchaseSuccess ? (
              <>
                {/* Modal Header */}
                <div className="flex justify-between items-start border-b border-zinc-700 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">Konfirmasi Pembelian</h3>
                    <p className="text-xs text-zinc-400">
                      Transaksi digital dengan lisensi seumur hidup
                    </p>
                  </div>
                  <button
                    onClick={resetModal}
                    className="text-zinc-400 hover:text-white text-lg p-1 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {/* Game summary */}
                <div className="flex items-center space-x-4 bg-black p-3 rounded-xl border border-zinc-700">
                  <div className="relative w-20 h-14 rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={game.image}
                      alt={game.title}
                      width={80}
                      height={56}
                      className="w-full h-full object-cover"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">{game.title}</h4>
                    <p className="text-xs text-zinc-400">{game.developer}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-white">
                      {formatRupiah(game.price)}
                    </span>
                  </div>
                </div>

                {/* Payment selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-300">
                    Pilih Metode Pembayaran:
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => setSelectedPayment("wallet")}
                      className={`p-3 rounded-lg border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                        selectedPayment === "wallet"
                          ? "bg-zinc-700 border-white text-white"
                          : "bg-zinc-800 border-zinc-600 text-zinc-400 hover:bg-zinc-700"
                      }`}
                    >
                      <span className="font-bold">Game Wallet</span>
                      <span className="text-[11px] text-zinc-300">
                        Saldo: {formatRupiah(userBalance)}
                      </span>
                    </button>

                    <button
                      onClick={() => setSelectedPayment("qris")}
                      className={`p-3 rounded-lg border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                        selectedPayment === "qris"
                          ? "bg-zinc-700 border-white text-white"
                          : "bg-zinc-800 border-zinc-600 text-zinc-400 hover:bg-zinc-700"
                      }`}
                    >
                      <span className="font-bold">QRIS Instant</span>
                      <span className="text-[11px] text-zinc-400">BCA / GoPay / OVO</span>
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="bg-black p-3 rounded-lg border border-zinc-700 text-xs space-y-1.5">
                  <div className="flex justify-between text-white font-bold text-sm">
                    <span>Total Pembayaran:</span>
                    <span>{formatRupiah(game.price)}</span>
                  </div>
                </div>

                {/* Modal Buttons */}
                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={resetModal}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    Batalkan
                  </button>
                  <button
                    onClick={handlePurchase}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all shadow-md cursor-pointer"
                  >
                    Selesaikan Pembelian
                  </button>
                </div>
              </>
            ) : (
              /* Success screen */
              <div className="text-center py-6 space-y-5">
                <div className="w-16 h-16 bg-zinc-800 border-2 border-white rounded-full flex items-center justify-center text-white mx-auto">
                  <CheckIcon className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">Pembelian Berhasil!</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Game <strong className="text-white">{game.title}</strong> telah ditambahkan ke Library-mu.
                  </p>
                </div>

                {/* License Key */}
                <div className="bg-black p-4 rounded-xl border border-zinc-700 text-left space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Kode Lisensi Game:
                  </span>
                  <div className="font-mono text-sm font-bold text-white bg-zinc-900 px-3 py-2 rounded border border-zinc-600 select-all flex justify-between items-center">
                    <span>{cdKey}</span>
                    <span className="text-[10px] text-green-400 font-sans font-normal">Aktif</span>
                  </div>
                  <p className="text-[11px] text-zinc-500">
                    Game dapat langsung diunduh melalui launcher desktop Anda.
                  </p>
                </div>

                <button
                  onClick={resetModal}
                  className="w-full py-2.5 px-4 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold transition-all cursor-pointer"
                >
                  Tutup &amp; Lanjutkan
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
