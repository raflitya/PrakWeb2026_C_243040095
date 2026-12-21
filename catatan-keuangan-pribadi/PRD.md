# Product Requirements Document (PRD) — KasKu (Catatan Keuangan Pribadi)

**Nama Aplikasi**: KasKu — Catatan Keuangan Sederhana  
**Pemilik Proyek**: Rafli Tya Rahman (NIM: 243040095 — Kelas C)  
**Stack Teknologi**: Next.js 16 (App Router, JavaScript `.jsx/.js`) + CSS Variables + `localStorage`  
**Identitas Visual**: Kombinasi warna **Dusty Purple**, **Charcoal**, dan **Gold**

---

## 1. Tujuan Produk
Membangun aplikasi web **Catatan Keuangan Pribadi** yang ringan, intuitif, dan siap produksi untuk membantu pengguna mencatat arus pemasukan dan pengeluaran harian, memantau ringkasan saldo secara *real-time*, memfilter riwayat transaksi berdasarkan jenis/kategori/kata kunci, serta mengekspor laporan sederhana ke format CSV tanpa ketergantungan konfigurasi basis data eksternal.

---

## 2. Pembagian Fitur Bertahap (Alur Branch & Pull Request)

### Iterasi 1 — Fondasi, PRD, RULES, & Tema (`feat/1-prd-dan-fondasi`)
- Dokumen `PRD.md`, `RULES.md`, dan `README.md`.
- Setup proyek Next.js App Router (`package.json`, `next.config.mjs`, `jsconfig.json`, `eslint.config.mjs`).
- Implementasi palet warna **Dusty Purple (`#8A6F9E`)**, **Charcoal (`#1C1B22` / `#26242E`)**, dan **Gold (`#D4AF37`)** di `src/app/globals.css`.
- Modul utilitas & kontrak data di `src/lib/finance.js`.
- Komponen `src/components/Navbar.jsx` dan `src/components/Footer.jsx`.

### Iterasi 2 — Form Input & Daftar Transaksi CRUD (`feat/2-form-dan-daftar-transaksi`)
- Komponen `src/components/TransactionForm.jsx`:
  - Pemilih jenis transaksi (`"income"` / Pemasukan dan `"expense"` / Pengeluaran).
  - Input judul/deskripsi transaksi (`title`), wajib diisi, maksimal 60 karakter.
  - Input nominal (`amount`) dalam Rupiah, wajib angka positif (`> 0`).
  - Pilihan kategori dinamis sesuai jenis transaksi (`INCOME_CATEGORIES` / `EXPENSE_CATEGORIES`).
  - Input tanggal (`date`) default hari ini (`YYYY-MM-DD`) dan catatan opsional (`note`, maksimal 120 karakter).
  - Mendukung mode **Tambah** dan mode **Edit** transaksi yang sudah ada, dengan tombol batal edit.
- Komponen `src/components/TransactionList.jsx`:
  - Menampilkan daftar transaksi terurut dari tanggal terbaru.
  - Badge kategori bernuansa Dusty Purple, nominal pemasukan & pengeluaran kontras, tombol **Edit** dan **Hapus**.
  - Persistensi otomatis ke `localStorage` pada kunci `"kasku-transactions-v1"`.

### Iterasi 3 — Ringkasan Saldo & Filter Pencarian (`feat/3-ringkasan-dan-filter`)
- Komponen `src/components/SummaryCards.jsx`:
  - Kartu **Total Saldo** beraksen Gold (`totalIncome - totalExpense`).
  - Kartu **Total Pemasukan** dan **Total Pengeluaran**.
  - Bar proporsi rasio pengeluaran terhadap pemasukan agar kesehatan kas langsung terlihat.
- Penambahan kontrol filter pada `TransactionList.jsx`:
  - Tab filter jenis: `"Semua"`, `"Pemasukan"`, `"Pengeluaran"`.
  - Dropdown filter kategori dan input pencarian judul/catatan secara *real-time*.
  - Tampilan *empty state* yang informatif bila hasil filter kosong.

### Iterasi 4 — Ekspor CSV, Reset Contoh Data, & Resolusi Konflik (`feat/4-ekspor-dan-resolusi-konflik`)
- Fitur **Ekspor CSV** (`exportTransactionsToCsv`) di `Navbar` / toolbar untuk mengunduh rekap transaksi.
- Fitur **Reset Data Contoh** untuk mengembalikan 5 transaksi awal atau membersihkan data.
- Pembaruan informasi versi & sinkronisasi cabang (`git pull origin main`) dengan penyelesaian *merge conflict* secara bersih.

---

## 3. Kontrak Struktur Data (WAJIB DIPATUHI)

Seluruh transaksi disimpan sebagai array objek JSON di `localStorage` dengan kunci **`"kasku-transactions-v1"`**. Setiap item wajib memiliki struktur persis sebagai berikut:

```json
{
  "id": "tx-1766300000001",
  "title": "Gaji Bulanan",
  "type": "income",
  "category": "Gaji & Bonus",
  "amount": 4500000,
  "date": "2026-12-01",
  "note": "Transfer bulanan"
}
```

### Spesifikasi Field:
| Field | Tipe | Wajib | Aturan Validasi |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Ya | Unik dengan format `"tx-<timestamp>-<suffix>"` |
| `title` | `string` | Ya | Tidak kosong, panjang 1–60 karakter |
| `type` | `"income" \| "expense"` | Ya | Hanya `"income"` atau `"expense"` |
| `category` | `string` | Ya | Sesuai daftar `INCOME_CATEGORIES` atau `EXPENSE_CATEGORIES` |
| `amount` | `number` | Ya | Bilangan bulat positif (`> 0`) |
| `date` | `string` | Ya | Format tanggal ISO `YYYY-MM-DD` |
| `note` | `string` | Tidak | Maksimal 120 karakter (string kosong `""` jika tidak diisi) |

---

## 4. Kriteria Penerimaan (Acceptance Criteria)

1. **Konsistensi Skema**: Seluruh komponen membaca dan menulis objek transaksi sesuai kontrak JSON Bagian 3 tanpa properti liar atau tipe data tidak valid.
2. **Validasi Form**: Form menolak pengiriman jika `title` kosong/`> 60` karakter atau `amount <= 0`; tombol submit berstatus `disabled` selama input tidak valid.
3. **Immutability & Persistensi**: Pembaruan state dilakukan secara *immutable* (`[newTx, ...transactions]`, `.map()`, `.filter()`) dan langsung tersinkronisasi ke `localStorage` (`"kasku-transactions-v1"`).
4. **Akurasi Perhitungan**: `Total Saldo = Total Pemasukan - Total Pengeluaran` terhitung akurat secara real-time saat menambah, mengubah, maupun menghapus transaksi.
5. **Filter & Pencarian**: Filter jenis, kategori, dan kata kunci bekerja simultan tanpa mengubah data asli di `localStorage`.
6. **SSR & Hydration Aman**: Aplikasi bebas error *hydration mismatch* pada Next.js App Router saat memuat data awal dari `localStorage`.
7. **Estetika & Responsivitas**: Menggunakan tema warna **Dusty Purple, Charcoal, dan Gold** dengan kontras terbaca baik di layar desktop maupun seluler.
8. **Kualitas Build**: Proyek lolos `npm run lint` dan `npm run build` tanpa error maupun warning yang menggagalkan deployment Vercel.
