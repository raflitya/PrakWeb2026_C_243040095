# CineVault — Katalog Film (Next.js 16)

Proyek **Tugas Terstruktur Modul 4** Praktikum Pemrograman Web 2026 menggunakan **Next.js 16 (App Router, JSX)** dengan kombinasi palet warna **Dusty Purple, Charcoal, dan Gold**.

## Fitur Utama

1. **Halaman Katalog Film Saya (`/` — Client Component)**
   - Terhubung ke Route Handler internal `/api/films` dan `/api/films/[id]`.
   - Menampilkan ringkasan KPI (Total Film, Sudah Ditonton, Watchlist, Rata-rata Rating).
   - Mendukung pencarian judul/sutradara, filter genre, filter status tontonan, tambah film (`POST`), ubah status & edit data (`PATCH`), serta hapus film (`DELETE`).

2. **Halaman Eksplorasi Publik (`/eksplor` & `/eksplor/[id]` — Server Component)**
   - Mengambil data film secara asinkron (`async/await`) dari API publik gratis **Studio Ghibli API** (`https://ghibliapi.vercel.app/films`).
   - Dilengkapi halaman detail dinamis `/eksplor/[id]` menggunakan `await params` dan `notFound()`.
   - Dilengkapi `loading.jsx` dan `error.jsx` pada `/eksplor` maupun `/eksplor/[id]`.

3. **Route Handlers CRUD Lengkap (`/api/films` & `/api/films/[id]`)**
   - `GET /api/films` (mendukung query `?cari=`, `?genre=`, `?status=`)
   - `POST /api/films` (validasi input dengan respon `400 Bad Request`)
   - `GET /api/films/[id]` (menggunakan `await params` dan cek ID `404 Not Found`)
   - `PATCH /api/films/[id]` (menggunakan `await params`, validasi `400 Bad Request`, dan cek ID `404 Not Found`)
   - `DELETE /api/films/[id]` (menggunakan `await params` dan cek ID `404 Not Found`)

## Struktur Folder

```text
tugas-modul4-katalog-film/
├── app/
│   ├── api/
│   │   └── films/
│   │       ├── route.js              # GET & POST /api/films
│   │       └── [id]/
│   │           └── route.js          # GET, PATCH, DELETE /api/films/[id]
│   ├── components/
│   │   ├── Footer.jsx & Footer.module.css
│   │   ├── KatalogFilmClient.jsx & KatalogFilmClient.module.css
│   │   └── Navbar.jsx & Navbar.module.css
│   ├── eksplor/
│   │   ├── page.jsx                  # Server Component daftar API publik
│   │   ├── loading.jsx               # Loading state daftar publik
│   │   ├── error.jsx                 # Error boundary daftar publik
│   │   ├── eksplor.module.css
│   │   └── [id]/
│   │       ├── page.jsx              # Server Component detail [id] (await params)
│   │       ├── loading.jsx           # Loading state detail
│   │       ├── error.jsx             # Error boundary detail
│   │       ├── not-found.jsx         # 404 detail film
│   │       └── detail.module.css
│   ├── globals.css                   # Tema Charcoal, Dusty Purple, Gold
│   ├── layout.jsx
│   ├── not-found.jsx
│   └── page.jsx
├── lib/
│   └── filmStore.js                  # In-memory store & fungsi validasi payload
├── postman/
│   └── Katalog_Film_API.postman_collection.json
├── LAPORAN.md                        # Template laporan singkat + panduan uji Postman
└── package.json
```

## Cara Menjalankan

```bash
cd tugas-modul4-katalog-film
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Untuk pengujian API, impor file `postman/Katalog_Film_API.postman_collection.json` ke Postman.
