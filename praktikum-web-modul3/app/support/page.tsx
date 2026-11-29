import React from "react";
import Link from "next/link";
import { ShieldCheckIcon, SteamLogo } from "@/components/Icons";

export const metadata = {
  title: "Pusat Bantuan & Kebijakan Refund — STEAMPLAY Store",
  description:
    "Informasi panduan pembelian, kebijakan pengembalian dana 14 hari, dan bantuan teknis akun Steam.",
};

export default function SupportPage() {
  const faqs = [
    {
      q: "Bagaimana kebijakan pengembalian dana (refund) di STEAMPLAY?",
      a: "Anda berhak mengajukan pengembalian dana penuh tanpa syarat apapun apabila game belum dimainkan lebih dari 2 jam dan diajukan dalam waktu kurang dari 14 hari sejak tanggal pembelian.",
    },
    {
      q: "Berapa lama proses dana refund kembali ke akun?",
      a: "Untuk pengembalian dana ke Steam Wallet, saldo akan masuk secara otomatis dalam kurun waktu 1 hingga 24 jam. Untuk metode QRIS atau kartu kredit, pengembalian memerlukan waktu 2-5 hari kerja perbankan.",
    },
    {
      q: "Apakah game yang dibeli dapat dimainkan di beberapa perangkat?",
      a: "Tentu saja! Dengan fitur Steam Cloud dan Family Sharing, seluruh game yang Anda miliki tersimpan di akun Anda dan dapat diinstal di PC desktop, laptop, maupun perangkat genggam Steam Deck.",
    },
    {
      q: "Bagaimana cara melakukan aktivasi CD-Key game?",
      a: "Buka menu akun atau klik tombol 'Beli Game Ini' di halaman detail. Setelah transaksi selesai, Anda akan menerima kode unik berupa STM-XXXX-XXXX yang dapat langsung ditukarkan.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="border-b border-[#1f2d3e] pb-8 space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs text-[#a4d007] font-semibold uppercase tracking-wider">
          <ShieldCheckIcon className="w-4 h-4" />
          <span>Layanan Dukungan & Bantuan</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Pusat Bantuan & Kebijakan Refund
        </h1>
        <p className="text-sm text-[#8f98a0] max-w-2xl leading-relaxed">
          Kami berkomitmen memberikan pengalaman berbelanja game yang aman, transparan, dan terpercaya bagi seluruh komunitas gamer Indonesia.
        </p>
      </div>

      {/* Refund Guarantee Highlight Box */}
      <div className="bg-gradient-to-r from-[#121d28] via-[#101924] to-[#121d28] border border-[#233549] rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 space-y-3">
            <div className="inline-block bg-[#4c6b22] text-[#a4d007] text-xs font-bold px-3 py-1 rounded">
              JAMINAN PENGEMBALIAN DANA 100%
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Aturan Refund &quot;2 Jam / 14 Hari&quot; Resmi Steam
            </h2>
            <p className="text-xs sm:text-sm text-[#8f98a0] leading-relaxed">
              Jika game yang Anda beli tidak dapat berjalan lancar di komputer Anda, tidak sengaja tertekan beli, atau tidak sesuai ekspektasi, Anda dapat meminta pengembalian dana melalui formulir bantuan kami.
            </p>
          </div>
          <div className="bg-[#0b0f15] border border-[#1e2a38] p-4 rounded-xl text-center space-y-2">
            <span className="text-xs text-[#8f98a0]">Waktu Respon Bantuan:</span>
            <div className="text-2xl font-black text-[#66c0f4]">&lt; 15 Menit</div>
            <span className="text-[11px] text-green-400">Tim Dukungan Aktif 24/7</span>
          </div>
        </div>
      </div>

      {/* FAQ Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Pertanyaan yang Sering Diajukan (FAQ)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#121922] border border-[#233346] rounded-xl p-6 space-y-2.5 shadow-md"
            >
              <h3 className="text-sm font-bold text-white flex items-start space-x-2">
                <span className="text-[#66c0f4]">Q:</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs text-[#8f98a0] pl-5 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Payment methods supported */}
      <div className="bg-[#121922] border border-[#233346] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h2 className="text-lg font-bold text-white">Metode Pembayaran Resmi Yang Didukung</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-[#17202d] p-4 rounded-xl border border-[#26374a] space-y-1">
            <span className="text-lg">💳</span>
            <h3 className="text-white font-bold">Steam Wallet IDR</h3>
            <p className="text-[11px] text-[#8f98a0]">Isi saldo instan tanpa biaya admin tambahan.</p>
          </div>
          <div className="bg-[#17202d] p-4 rounded-xl border border-[#26374a] space-y-1">
            <span className="text-lg">📱</span>
            <h3 className="text-white font-bold">QRIS Nasional</h3>
            <p className="text-[11px] text-[#8f98a0]">BCA Mobile, Mandiri, GoPay, OVO, Dana.</p>
          </div>
          <div className="bg-[#17202d] p-4 rounded-xl border border-[#26374a] space-y-1">
            <span className="text-lg">🏦</span>
            <h3 className="text-white font-bold">Virtual Account</h3>
            <p className="text-[11px] text-[#8f98a0]">Transfer bank otomatis dengan verifikasi 3 detik.</p>
          </div>
          <div className="bg-[#17202d] p-4 rounded-xl border border-[#26374a] space-y-1">
            <span className="text-lg">🌐</span>
            <h3 className="text-white font-bold">Visa & Mastercard</h3>
            <p className="text-[11px] text-[#8f98a0]">Kartu kredit/debit online 3D-Secure.</p>
          </div>
        </div>
      </div>

      {/* Contact box */}
      <div className="text-center bg-[#0e141b] border border-[#1f2d3e] p-8 rounded-2xl space-y-4">
        <h3 className="text-lg font-bold text-white">Masih Butuh Bantuan Terkait Game Anda?</h3>
        <p className="text-xs text-[#8f98a0] max-w-md mx-auto leading-relaxed">
          Hubungi tim support mahasiswa melalui repositori GitHub resmi kami.
        </p>
        <Link
          href="/games"
          className="inline-flex items-center space-x-2 bg-[#223042] hover:bg-[#2c3d52] text-white text-xs font-semibold py-2.5 px-6 rounded-lg border border-[#374c65] transition-all"
        >
          <span>Eksplorasi Katalog Game</span>
        </Link>
      </div>
    </div>
  );
}
