# KasKu — Catatan Keuangan Pribadi

Aplikasi pencatat keuangan pribadi sederhana berbasis **Next.js (App Router)** dengan palet warna **Dusty Purple, Charcoal, dan Gold**. Dibangun untuk memenuhi standar **Proyek Mandiri Akhir** Praktikum Pemrograman Web 2026.

## Identitas Pengembang
- **Nama**: Rafli Tya Rahman
- **NIM**: 243040095
- **Kelas**: C
- **Repositori**: https://github.com/raflitya/PrakWeb2026_C_243040095

## Fitur Utama
- Pencatatan transaksi **Pemasukan** & **Pengeluaran** lengkap dengan kategori, tanggal, dan catatan.
- Edit dan hapus transaksi secara instan dengan validasi input.
- Ringkasan **Total Saldo**, **Total Pemasukan**, **Total Pengeluaran**, dan indikator rasio pengeluaran.
- Filter berdasarkan jenis, kategori, dan pencarian teks secara *real-time*.
- Penyimpanan lokal otomatis (`localStorage`) dan ekspor rekap ke file `.csv`.

## Menjalankan Secara Lokal

```bash
cd catatan-keuangan-pribadi
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) pada peramban.

## Deployment Vercel
Atur **Root Directory** pada proyek Vercel ke `catatan-keuangan-pribadi`. Proyek menggunakan `npm run build` standar Next.js tanpa variabel lingkungan tambahan.
