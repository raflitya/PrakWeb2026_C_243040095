# STEAMPLAY Store — Tugas Terstruktur 3 (Next.js 16)

Platform web katalog dan jual beli game digital bertema Steam Store yang dibangun menggunakan **Next.js 16 App Router**, **React 19**, **Tailwind CSS v4**, dan **TypeScript**.

Dibuat oleh:
* **Nama**: Rafli Tya Rahman (Raflitya)
* **NIM**: 243040095
* **Kelas**: C
* **Repositori GitHub**: [https://github.com/raflitya/PrakWeb2026_C_243040095](https://github.com/raflitya/PrakWeb2026_C_243040095)

---

## 🎯 Fitur & Pemenuhan Rubrik Penilaian (Sangat Baik 85 - 100)
1. **Root Layout & Active Link**:
   * Root Layout (`app/layout.tsx`) membungkus seluruh aplikasi tanpa redundansi kode.
   * Active Link dinamis menggunakan `usePathname()` pada `components/Navbar.tsx` dengan highlight aksen Steam cyan `#66c0f4`.
2. **Minimal 3 Halaman Statis**:
   * `/` (Beranda & Hero Showcase)
   * `/about` (Tentang Platform & Profil Mahasiswa)
   * `/support` (Pusat Bantuan & Kebijakan Refund)
   * `/news` (Berita & Pembaruan Komunitas)
3. **Nested Layout**:
   * `app/games/layout.tsx` membungkus seluruh sub-katalog game dengan sub-header khusus dan statistik store.
4. **Dynamic Route `[id]` dengan `await params` & `notFound()`**:
   * `app/games/[id]/page.tsx` memproses parameter rute secara asinkron (`const { id } = await params;`) dan memanggil `notFound()` saat ID tidak valid.
5. **Custom Not Found Pages**:
   * `app/not-found.tsx` dan `app/games/[id]/not-found.tsx` bertema Steam Error 404.
6. **Server vs Client Component**:
   * Direktif `'use client'` hanya diisolasi pada komponen interaktif (`Navbar.tsx`, `GameCatalogInteractive.tsx`, `GameDetailInteractive.tsx`). Seluruh halaman rute utama tetap berupa Server Components berkecepatan tinggi.

---

## 🚀 Cara Menjalankan

```bash
# Jalankan mode development
npm run dev

# Jalankan mode production build
npm run build
npm start
```

Akses aplikasi di browser: **http://localhost:3000**
