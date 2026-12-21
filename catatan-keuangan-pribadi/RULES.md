# Aturan Teknis Proyek (AI & Developer Guardrails)

1. **Framework & Bahasa**: Gunakan Next.js App Router dengan JavaScript standar (`.jsx` dan `.js`). Dilarang menggunakan TypeScript (`.ts` / `.tsx`).
2. **Sistem Styling**: Gunakan CSS native dengan CSS Custom Properties di `src/app/globals.css`. Dilarang menginstal library CSS eksternal atau paket ikon berat agar build Vercel cepat dan bersih.
3. **Palet Warna Wajib**: Pertahankan kombinasi warna **Dusty Purple** (`#8A6F9E` / `#B39BC8`), **Charcoal** (`#1C1B22` / `#26242E`), dan **Gold** (`#D4AF37` / `#E6C86E`) di seluruh komponen.
4. **Struktur Direktori**:
   - Halaman dan layout berada di `src/app/`.
   - Seluruh komponen UI berada di `src/components/`.
   - Skema data, formatter Rupiah, validasi, dan helper penyimpanan berada di `src/lib/finance.js`.
5. **Kepatuhan Kontrak Data**: Nama properti JSON (`id`, `title`, `type`, `category`, `amount`, `date`, `note`) dan kunci `localStorage` (`"kasku-transactions-v1"`) harus persis mengikuti `PRD.md` Bagian 3.
6. **Server vs Client Component**: Isolasi direktif `'use client'` hanya pada komponen yang membutuhkan state atau event browser, serta lindungi akses `localStorage` dari eksekusi SSR.
7. **Alur Kerja Git**: Setiap iterasi fitur wajib dikembangkan pada *feature branch* terpisah dan diuji dengan `npm run lint` serta `npm run build` sebelum mengajukan *Pull Request* ke `main`.
