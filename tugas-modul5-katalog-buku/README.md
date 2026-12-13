# PustakaLoka — Katalog Buku Sederhana (Next.js + Prisma + Supabase)

Aplikasi **Katalog Buku Sederhana** untuk Praktikum Pemrograman Web 2026 menggunakan **Next.js 16 (App Router)**, **Prisma ORM**, dan **Supabase PostgreSQL** dengan kombinasi tema **Dusty Purple, Charcoal, dan Gold**.

## Fitur Utama

1. **Skema Prisma & Konfigurasi Supabase (`prisma/schema.prisma`)**
   - Model `Book` dengan 4 tipe data berbeda:
     - `Int`: `id`, `year`
     - `String`: `title`, `author`, `category` (`@default("Umum")`)
     - `Boolean`: `available` (`@default(true)`)
     - `DateTime`: `createdAt` (`@default(now())`), `updatedAt` (`@updatedAt`)
   - Pemisahan `DATABASE_URL` (Transaction Pooler port `6543`) dan `DIRECT_URL` (Direct Connection port `5432`).

2. **Operasi CRUD Lengkap via Server Actions (`src/app/actions.ts`)**
   - **Create**: `createBook` menambah buku baru dengan validasi input kosong dan validasi tahun terbit.
   - **Read & Search**: `src/app/page.tsx` mengambil daftar buku dari Supabase via `prisma.book.findMany` serta pencarian kata kunci (`contains` dengan `mode: "insensitive"`).
   - **Update**: `updateBook` mengubah seluruh data buku melalui modal edit, serta `toggleBookAvailability` untuk mengubah status `Tersedia` / `Dipinjam`.
   - **Delete**: `deleteBook` menghapus buku dengan konfirmasi dua langkah.
   - Pembaruan antarmuka otomatis secara real-time menggunakan `revalidatePath("/")`.

## Struktur Folder

```text
tugas-modul5-katalog-buku/
├── prisma/
│   └── schema.prisma         # Model Book (Int, String, Boolean, DateTime)
├── src/
│   ├── app/
│   │   ├── actions.ts        # Server Actions CRUD + validasi + revalidatePath
│   │   ├── globals.css       # Variabel warna Charcoal, Dusty Purple, Gold
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.module.css   # Layout halaman utama
│   │   └── page.tsx          # Server Component (Read & Search prisma.book.findMany)
│   ├── components/
│   │   ├── BookFields.tsx    # Field input bersama Create & Edit
│   │   ├── BookForm.tsx      # Form Tambah Buku (Client Component)
│   │   ├── BookList.tsx      # Daftar buku, Edit Modal, Toggle Status, Hapus
│   │   └── Catalog.module.css
│   └── lib/
│       └── prisma.ts         # Singleton PrismaClient
├── .env.example              # Template variabel environment (aman untuk Git)
├── .gitignore                # Memastikan .env tidak ter-commit
├── package.json
└── README.md
```

## Cara Menjalankan

1. Salin `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
2. Isi `DATABASE_URL` dan `DIRECT_URL` dari dashboard Supabase (**Connect → ORMs → Prisma**).
3. Install dependensi dan sinkronisasi skema ke Supabase:
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   ```
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.
