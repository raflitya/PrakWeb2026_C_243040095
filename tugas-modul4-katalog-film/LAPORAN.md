# Laporan Singkat Tugas Terstruktur — Katalog Film Next.js 16

- **Nama**: Rafli Tya Rahman
- **NIM**: 243040095
- **Kelas**: C
- **Tema Aplikasi**: CineVault — Katalog Film Pribadi & Eksplorasi Film Publik
- **Repositori**: [https://github.com/raflitya/PrakWeb2026_C_243040095](https://github.com/raflitya/PrakWeb2026_C_243040095)

---

## 1. Penjelasan Aplikasi & Arsitektur

Aplikasi **CineVault** dibangun menggunakan **Next.js 16 App Router (JSX)** dengan palet warna **Charcoal** sebagai latar utama (`#18181D`, `#222229`), **Dusty Purple** sebagai identitas kartu/kategori (`#7D5C82`, `#C9ADD0`), dan **Gold** sebagai aksen rating serta tombol aksi utama (`#D4AF37`).

### A. Konsumsi API Publik (Server Component)
- **Daftar Film Publik (`/eksplor`)**: File `app/eksplor/page.jsx` bertindak sebagai *async Server Component* yang mengambil data dari API publik gratis **Studio Ghibli API** (`https://ghibliapi.vercel.app/films`) menggunakan `async/await` dan opsi `cache: "no-store"`.
- **Detail Film Publik (`/eksplor/[id]`)**: File `app/eksplor/[id]/page.jsx` membaca parameter rute dinamis menggunakan sintaks Next.js 16 `const { id } = await params;` lalu mengambil detail film dari `https://ghibliapi.vercel.app/films/{id}`. Jika API mengembalikan status `404`, halaman memanggil `notFound()` menuju `not-found.jsx`.
- **Loading & Error Handling**: Baik `/eksplor` maupun `/eksplor/[id]` dilengkapi `loading.jsx` untuk tampilan *skeleton* saat data sedang diambil, serta `error.jsx` (`"use client"`) dengan tombol `reset()` apabila terjadi gangguan jaringan/API.

### B. Route Handlers CRUD & Validasi
Seluruh endpoint berada di bawah `app/api/films/`:
1. `GET /api/films` (`app/api/films/route.js`): Mengembalikan seluruh daftar film (`200 OK`) dan mendukung filter `?cari=`, `?genre=`, dan `?status=`.
2. `POST /api/films` (`app/api/films/route.js`): Memvalidasi `judul`, `sutradara`, `genre`, `tahun` (`1888–2030`), dan `rating` (`0–10`) melalui `validasiPayloadFilm()` di `lib/filmStore.js`. Jika tidak valid, mengembalikan `400 Bad Request`; jika valid, menambah data dan mengembalikan `201 Created`.
3. `GET /api/films/[id]` (`app/api/films/[id]/route.js`): Menggunakan `await params`. Jika ID tidak ditemukan, mengembalikan `404 Not Found`; jika ditemukan, mengembalikan `200 OK`.
4. `PATCH /api/films/[id]` (`app/api/films/[id]/route.js`): Menggunakan `await params`, mengecek keberadaan ID (`404 Not Found`), memvalidasi payload parsial (`400 Bad Request` bila field kosong/di luar rentang), lalu memperbarui data (`200 OK`).
5. `DELETE /api/films/[id]` (`app/api/films/[id]/route.js`): Menggunakan `await params`, mengecek ID (`404 Not Found`), dan menghapus film (`200 OK`).

### C. Antarmuka Client Component
File `app/components/KatalogFilmClient.jsx` (`"use client"`) terhubung langsung ke API internal (`/api/films` dan `/api/films/[id]`) untuk menampilkan ringkasan KPI, formulir tambah film, pencarian & filter kategori/status, edit data film secara langsung (*inline edit*), toggle status tontonan, serta hapus film dengan umpan balik error/sukses yang jelas.

---

## 2. Tangkapan Layar Antarmuka Web

> *Catatan: Lengkapi bagian ini dengan screenshot web dari browser pada `http://localhost:3000`.*

1. **Halaman Utama Katalog Saya (`/`)**  
   `[Sisipkan Screenshot Halaman Utama Katalog Film]`

2. **Halaman Eksplorasi Publik (`/eksplor`)**  
   `[Sisipkan Screenshot Halaman Eksplorasi Studio Ghibli]`

3. **Halaman Detail Film Publik (`/eksplor/[id]`)**  
   `[Sisipkan Screenshot Halaman Detail Film]`

---

## 3. Bukti Uji Endpoint di Postman

Impor file koleksi `postman/Katalog_Film_API.postman_collection.json` ke Postman, pastikan server berjalan (`npm run dev`), lalu uji seluruh skenario berikut:

| No | Skenario Uji | Method & Endpoint | Status Harapan | Bukti Screenshot |
|----|--------------|-------------------|----------------|------------------|
| 1 | Ambil semua film | `GET /api/films` | `200 OK` | `[Sisipkan Screenshot]` |
| 2 | Filter & cari film | `GET /api/films?cari=dune&genre=Sci-Fi` | `200 OK` | `[Sisipkan Screenshot]` |
| 3 | Tambah film valid | `POST /api/films` | `201 Created` | `[Sisipkan Screenshot]` |
| 4 | Tambah film input tidak valid | `POST /api/films` | `400 Bad Request` | `[Sisipkan Screenshot]` |
| 5 | Ambil detail film ID valid | `GET /api/films/1` | `200 OK` | `[Sisipkan Screenshot]` |
| 6 | Ambil detail film ID tidak ada | `GET /api/films/999` | `404 Not Found` | `[Sisipkan Screenshot]` |
| 7 | Update film valid | `PATCH /api/films/3` | `200 OK` | `[Sisipkan Screenshot]` |
| 8 | Update film input tidak valid | `PATCH /api/films/3` | `400 Bad Request` | `[Sisipkan Screenshot]` |
| 9 | Update film ID tidak ada | `PATCH /api/films/999` | `404 Not Found` | `[Sisipkan Screenshot]` |
| 10 | Hapus film ID valid | `DELETE /api/films/6` | `200 OK` | `[Sisipkan Screenshot]` |
| 11 | Hapus film ID tidak ada | `DELETE /api/films/999` | `404 Not Found` | `[Sisipkan Screenshot]` |
