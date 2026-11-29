# LAPORAN TUGAS TERSTRUKTUR 3
## PRAKTIKUM PEMROGRAMAN WEB 2026 (NEXT.JS 16 APP ROUTER)

---

### IDENTITAS MAHASISWA
* **Nama Lengkap**: Rafli Tya Rahman (Raflitya)
* **Nomor Induk Mahasiswa (NIM)**: 243040095
* **Kelas**: C
* **Program Studi**: Teknik Informatika
* **Fakultas**: Fakultas Teknik - Universitas Pasundan
* **Tautan Repositori GitHub**: [https://github.com/raflitya/PrakWeb2026_C_243040095](https://github.com/raflitya/PrakWeb2026_C_243040095)

---

## 1. RINGKASAN PROYEK & KONSEP DESAIN

### A. Tema Aplikasi: STEAMPLAY Store (Jual Beli & Katalog Game Digital seperti Steam)
Aplikasi ini merupakan platform toko digital dan katalog game PC resmi yang mengadopsi fungsionalitas dan estetika antarmuka **Steam Store** dari Valve. Pengguna dapat:
1. Menjelajahi berbagai judul game terpopuler (*Cyberpunk 2077*, *ELDEN RING*, *Black Myth: Wukong*, *HELLDIVERS 2*, *Red Dead Redemption 2*, *Baldur's Gate 3*, dll).
2. Melakukan pencarian instan dan penyaringan berdasarkan genre (*RPG*, *Aksi*, *Dunia Terbuka*, *Souls-like*, *Indie*, *Metroidvania*), diskon spesial, dan pengurutan harga/rating.
3. Membuka halaman detail dinamis game untuk melihat trailer galeri cuplikan layar interaktif, deskripsi naratif, ulasan sentimen pengguna, dan tabel spesifikasi sistem PC (*Minimum vs Recommended*).
4. Melakukan simulasi transaksi pembelian lisensi game dengan pengurangan saldo *Steam Wallet* atau *QRIS Instant*, serta menerima kode unik lisensi resmi (*Steam CD-Key*).
5. Mengelola daftar keinginan (*Wishlist*) secara interaktif.

### B. Konsep Warna & Antarmuka (Tidak Norak / Clean Dark Steam Aesthetic)
Desain antarmuka dirancang mengikuti palet warna resmi Steam yang elegan, modern, dan nyaman untuk mata:
* **Background Utama**: Deep Slate/Obsidian (`#0b0f15`) dan Dark Charcoal Panel (`#101822`).
* **Card & Container**: Navy Blue Slate (`#16202d`, `#1b2838`) dengan border halus (`#233346`).
* **Warna Aksen Navigasi & Teks Sorotan**: Steam Cyan Ice Blue (`#66c0f4`).
* **Warna Diskon & Tombol Pembelian**: Steam Green Badge (`#4c6b22`, `#a4d007`).
* **Tipografi**: Menggunakan font sans-serif modern yang tajam dan kontras tinggi.
* **Hasil**: Tampilan profesional, imersif bagi gamer, dan bebas dari warna-warni yang mencolok atau norak.

---

## 2. PEMENUHAN SPESIFIKASI TUGAS & RUBRIK PENILAIAN (SANGAT BAIK: 85 - 100)

| No | Syarat Tugas / Rubrik | File Implementasi | Penjelasan Teknis & Bukti |
|:---|:---|:---|:---|
| 1 | **Root Layout & Active Link** | `app/layout.tsx`<br>`components/Navbar.tsx` | Root Layout membungkus seluruh aplikasi secara konsisten tanpa pengulangan markup. Komponen `Navbar` mendeteksi rute aktif menggunakan hook Next.js `usePathname()`, memberikan highlight warna `#66c0f4` dan border indikator bawah secara dinamis pada menu aktif. |
| 2 | **Minimal 3 Halaman Statis** | `app/page.tsx`<br>`app/about/page.tsx`<br>`app/support/page.tsx`<br>`app/news/page.tsx` | Dibuat **4 halaman statis lengkap** (Beranda Utama, Profil Pengembang & Platform, Pusat Bantuan & Refund, Berita Komunitas) yang dirender sebagai Server Component berkinerja tinggi. |
| 3 | **1 Nested Layout** | `app/games/layout.tsx` | Layout bersarang khusus untuk sub-direktori `/games` yang membungkus katalog dan seluruh detail game. Menampilkan sub-header katalog resmi, statistik toko, dan sub-navigasi tanpa menduplikasi Root Navbar dan Footer. |
| 4 | **1 Dynamic Route `[id]` dengan `await params`** | `app/games/[id]/page.tsx` | Menggunakan dynamic route `app/games/[id]/page.tsx`. Parameter URL di-handle secara asinkron menggunakan sintaks standar Next.js 16: `const { id } = await params;`. Memanggil fungsi `getGameById(id)`. |
| 5 | **Penanganan `notFound()` & `not-found.js`** | `app/not-found.tsx`<br>`app/games/[id]/not-found.tsx` | Jika ID game yang dicari tidak ada dalam basis data, fungsi `notFound()` dari `next/navigation` langsung dipanggil dan merender antarmuka 404 kustom bertema Steam dengan tombol kembali ke katalog. |
| 6 | **Pemisahan Server vs Client Component** | Halaman vs `components/` | Direktif `'use client'` **hanya** dipasang pada komponen interaktif yang membutuhkan *state* dan browser events (`Navbar.tsx`, `GameCatalogInteractive.tsx`, `GameDetailInteractive.tsx`). Seluruh halaman rute utama tetap berupa React Server Components. Bebas error konsol. |
| 7 | **Navigasi Menggunakan `<Link>`** | Seluruh Komponen | Semua perpindahan halaman antar rute internal menggunakan komponen `<Link>` dari `next/link` untuk *client-side navigation* yang instan tanpa *full page reload*. |

---

## 3. PETA STRUKTUR DIREKTORI (APP ROUTER)

```
praktikum-web-modul3/
├── app/
│   ├── layout.tsx                 # Root Layout: Metadata, font, Navbar global, Footer global
│   ├── globals.css                # Palet tema Steam gelap, utilitas Tailwind, kustom scrollbar
│   ├── page.tsx                   # [Halaman Statis 1] Beranda: Hero showcase, penawaran spesial, kategori
│   ├── not-found.tsx              # Custom 404 Root Error Page bertema Steam
│   ├── about/
│   │   └── page.tsx               # [Halaman Statis 2] Tentang Platform & Profil Mahasiswa (243040095)
│   ├── support/
│   │   └── page.tsx               # [Halaman Statis 3] Pusat Bantuan, FAQ, & Kebijakan Refund 14 Hari
│   ├── news/
│   │   └── page.tsx               # [Halaman Statis 4] Berita Komunitas & Pembaruan Game
│   └── games/
│       ├── layout.tsx             # [Nested Layout] Sub-header toko, breadcrumb, statistik katalog
│       ├── page.tsx               # Katalog Game: Menyediakan data ke komponen filter interaktif
│       └── [id]/
│           ├── page.tsx           # [Dynamic Route] Detail Game (await params + notFound())
│           └── not-found.tsx      # Custom 404 khusus jika ID game tidak valid
├── components/
│   ├── Navbar.tsx                 # [Client Component] Active link via usePathname(), menu responsif
│   ├── Footer.tsx                 # [Server Component] Informasi hak cipta, legalitas, identitas tugas
│   ├── GameCard.tsx               # [Server Component] Kartu game dengan badge diskon & tautan <Link>
│   ├── GameCatalogInteractive.tsx # [Client Component] Pencarian real-time, filter genre, urutkan harga
│   ├── GameDetailInteractive.tsx  # [Client Component] Galeri thumbnail, modal checkout, toggle wishlist
│   └── Icons.tsx                  # Ikon SVG Steam, Windows, Mac, Steam Deck, Cart, Heart, Star
├── data/
│   └── games.ts                   # Basis data 8 game (spesifikasi PC, harga rupiah, review, screenshot)
├── next.config.ts                 # Konfigurasi Next.js 16 & izin gambar remote
├── package.json                   # Dependensi Next.js 16, React 19, Tailwind CSS v4
├── tsconfig.json                  # Konfigurasi TypeScript & path alias @/*
└── LAPORAN.md                     # Berkas laporan terstruktur ini
```

---

## 4. DAFTAR PANDUAN SCREENSHOT UNTUK LAPORAN

Untuk melengkapi pengumpulan laporan tugas, silakan ambil tangkapan layar (*screenshot*) pada halaman-halaman berikut saat server lokal berjalan di `http://localhost:3000`:

1. **Screenshot 1 — Halaman Beranda / Home (`/`)**:
   * Menampilkan Hero Banner rekomendasi game, penawaran diskon spesial akhir pekan, dan kartu kategori game.
2. **Screenshot 2 — Halaman Katalog Game (`/games`)**:
   * Menunjukkan Nested Layout (sub-header katalog) dan fitur interaktif pencarian serta filter genre game.
3. **Screenshot 3 — Halaman Detail Game Dinamis (`/games/cyberpunk-2077` atau `/games/elden-ring`)**:
   * Menampilkan detail game, informasi developer, sentimen ulasan, dan tabel spesifikasi sistem PC Minimum & Rekomendasi.
4. **Screenshot 4 — Komponen Interaktif (Galeri Screenshot & Modal Checkout)**:
   * Menampilkan pergantian cuplikan layar saat thumbnail diklik, serta modal pop-up konfirmasi pembelian game beserta kode lisensi Steam CD-Key.
5. **Screenshot 5 — Halaman Tentang Kami (`/about`)**:
   * Menampilkan profil mahasiswa (Nama: Rafli Tya Rahman, NIM: 243040095, Kelas: C) dan pemenuhan rubrik tugas.
6. **Screenshot 6 — Halaman Bantuan & Refund (`/support`)**:
   * Menampilkan jaminan refund 14 hari / 2 jam bermain, metode pembayaran QRIS/Wallet, dan FAQ.
7. **Screenshot 7 — Halaman Berita Komunitas (`/news`)**:
   * Menampilkan artikel pembaruan patch dan diskon musiman.
8. **Screenshot 8 — Halaman 404 Not Found (`/games/game-tidak-ada`)**:
   * Menunjukkan halaman error 404 bertema Steam yang otomatis dipicu ketika parameter dynamic route tidak ditemukan.
9. **Screenshot 9 — Bukti Active Link Menyala**:
   * Menunjukkan navigasi navbar atas yang berubah warna/terdapat garis bawah aktif sesuai halaman yang dibuka.
10. **Screenshot 10 — Terminal Build Berhasil**:
    * Menunjukkan output perintah `npm run build` yang sukses tanpa error dengan tanda centang hijau untuk seluruh rute statis dan dinamis.

---

## 5. CARA MENJALANKAN DI LOCALHOST

Pastikan Node.js (versi 18.18+ atau 20+) sudah terinstal di komputer Anda:

```bash
# 1. Pindah ke direktori tugas modul 3
cd praktikum-web-modul3

# 2. Instal dependensi (apabila belum)
npm install

# 3. Jalankan server pengembangan (development)
npm run dev

# 4. Atau jalankan versi produksi (optimized build)
npm run build
npm start
```

Buka peramban (browser) dan akses:
👉 **[http://localhost:3000](http://localhost:3000)**
