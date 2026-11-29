# Portofolio Raflitya - Praktikum Pemrograman Web 2026

**Nama**: Raflitya (Rafli Tya Rahman)  
**NIM**: 243040095  
**Kelas**: C  
**Repositori**: [https://github.com/raflitya/PrakWeb2026_C_243040095](https://github.com/raflitya/PrakWeb2026_C_243040095)

---

## 🎮 Modul 3: STEAMPLAY Store (Next.js 16 App Router)

Aplikasi web toko katalog & jual beli game digital modern bertema Steam Store (`praktikum-web-modul3`) yang memenuhi standar **Rubrik Penilaian Sangat Baik (85 - 100)**:

* **Root Layout & Active Link**: Menggunakan `usePathname()` untuk menandai link aktif di navigasi secara dinamis.
* **4 Halaman Statis**: Beranda (`/`), Tentang Pengembang (`/about`), Pusat Bantuan & Refund (`/support`), dan Berita Komunitas (`/news`).
* **1 Nested Layout**: `app/games/layout.tsx` untuk sub-navigasi katalog game dan statistik toko.
* **1 Dynamic Route**: `app/games/[id]/page.tsx` dengan sintaks asinkron `await params` dan `notFound()`.
* **Halaman 404 Kustom**: `app/not-found.tsx` dan `app/games/[id]/not-found.tsx` bertema Steam Error 404.
* **Server vs Client Components**: `'use client'` hanya diisolasi pada komponen interaktif (`Navbar`, pencarian & filter katalog, galeri & modal checkout pembelian).
* **Desain Elegan**: Mengadopsi palet warna gelap resmi Steam (slate gelap, navy, aksen cyan `#66c0f4`, hijau diskon `#a4d007`), responsif, dan tidak norak.

### Cara Menjalankan Modul 3:
```bash
cd praktikum-web-modul3
npm run dev
# Akses di: http://localhost:3000
```

---

## 🌟 Fitur Utama Portofolio Raflitya (Modul 1 & 2)

1. **Komponen Kartu Profil Mandiri** (`KartuProfil.jsx`) untuk menampilkan identitas mahasiswa (nama, NIM, kelas, prodi, dan tautan GitHub).
2. **Keahlian yang Dikuasai (HTML, CSS, Java, PHP, MySQL)** dengan komponen `BadgeSkill.jsx` dinamis.
3. **Pemisahan Modul Komponen Mata Kuliah** dengan komponen `ItemMatkul.jsx`.
4. **Showcase Portofolio Mini (4 Kartu Proyek)** dengan tautan repositori GitHub:
   - **Proyek 1**: [Tugas Besar Pemrograman Web 2025](https://github.com/raflitya/pw2025_tubes_243040095-)
   - **Proyek 2**: [Proyek 1 Pengantar Teknologi Web 2024](https://github.com/raflitya/itw2024_project1_243040095-)
   - **Proyek 3**: [Praktikum Basis Data 2025 Kelas C](https://github.com/raflitya/PBD2025_C_243040095)
   - **Proyek 4**: [Praktikum Pemrograman Web 2026 Kelas C](https://github.com/raflitya/PrakWeb2026_C_243040095)
5. **Halaman Pengalaman Magang**:
   - **Instansi**: Dinas Lingkungan Hidup
   - **Bidang**: Administrasi (Staff Administrasi Magang)
   - Mencakup tanggung jawab administrasi perkantoran, pengarsipan surat masuk & keluar, digitalisasi dokumen lingkungan, serta rekapitulasi data operasional.
