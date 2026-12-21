export const STORAGE_KEY = "kasku-transactions-v1";

export const INCOME_CATEGORIES = [
  "Gaji & Bonus",
  "Freelance",
  "Uang Saku",
  "Investasi",
  "Lainnya",
];

export const EXPENSE_CATEGORIES = [
  "Makanan & Minuman",
  "Transportasi",
  "Tagihan & Utilitas",
  "Belanja",
  "Pendidikan",
  "Hiburan",
  "Kesehatan",
  "Lainnya",
];

export const INITIAL_TRANSACTIONS = [
  {
    id: "tx-1766300000001",
    title: "Uang Saku Bulanan",
    type: "income",
    category: "Uang Saku",
    amount: 2500000,
    date: "2026-12-01",
    note: "Transfer awal bulan Desember",
  },
  {
    id: "tx-1766300000002",
    title: "Proyek Freelance Landing Page",
    type: "income",
    category: "Freelance",
    amount: 1250000,
    date: "2026-12-08",
    note: "Pelunasan desain web portofolio",
  },
  {
    id: "tx-1766300000003",
    title: "Makan Siang & Kopi Kampus",
    type: "expense",
    category: "Makanan & Minuman",
    amount: 85000,
    date: "2026-12-14",
    note: "Warteg dan es kopi susu",
  },
  {
    id: "tx-1766300000004",
    title: "Paket Internet & Kuota",
    type: "expense",
    category: "Tagihan & Utilitas",
    amount: 150000,
    date: "2026-12-16",
    note: "Perpanjangan paket bulanan",
  },
  {
    id: "tx-1766300000005",
    title: "Buku Referensi Pemrograman Web",
    type: "expense",
    category: "Pendidikan",
    amount: 185000,
    date: "2026-12-19",
    note: "Persiapan proyek akhir semester",
  },
];

/**
 * Format angka menjadi Rupiah (IDR) tanpa desimal.
 */
export function formatRupiah(amount) {
  const numeric = Number(amount) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(numeric);
}

/**
 * Format string tanggal YYYY-MM-DD ke format tanggal Indonesia ringkas.
 */
export function formatDateId(dateString) {
  if (!dateString) return "-";
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

/**
 * Mengembalikan tanggal hari ini dalam format YYYY-MM-DD sesuai waktu lokal.
 */
export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Validasi input transaksi sesuai kontrak PRD.md Bagian 3.
 */
export function validateTransactionInput(input) {
  const title = String(input.title || "").trim();
  const amount = Number(input.amount);
  const type = input.type;
  const category = String(input.category || "").trim();
  const date = String(input.date || "").trim();
  const note = String(input.note || "").trim();

  if (!title) {
    return { valid: false, message: "Judul transaksi wajib diisi." };
  }
  if (title.length > 60) {
    return { valid: false, message: "Judul maksimal 60 karakter." };
  }
  if (type !== "income" && type !== "expense") {
    return { valid: false, message: "Jenis transaksi tidak valid." };
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return { valid: false, message: "Nominal harus lebih dari Rp 0." };
  }
  if (!category) {
    return { valid: false, message: "Kategori wajib dipilih." };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { valid: false, message: "Format tanggal tidak valid." };
  }
  if (note.length > 120) {
    return { valid: false, message: "Catatan maksimal 120 karakter." };
  }

  return { valid: true, message: "" };
}

/**
 * Hitung ringkasan total pemasukan, total pengeluaran, saldo bersih, dan rasio.
 */
export function calculateSummary(transactions) {
  const totals = transactions.reduce(
    (acc, item) => {
      const value = Number(item.amount) || 0;
      if (item.type === "income") {
        acc.totalIncome += value;
      } else if (item.type === "expense") {
        acc.totalExpense += value;
      }
      return acc;
    },
    { totalIncome: 0, totalExpense: 0 }
  );

  const balance = totals.totalIncome - totals.totalExpense;
  const expenseRatio =
    totals.totalIncome > 0
      ? Math.min(100, Math.round((totals.totalExpense / totals.totalIncome) * 100))
      : totals.totalExpense > 0
        ? 100
        : 0;

  return {
    totalIncome: totals.totalIncome,
    totalExpense: totals.totalExpense,
    balance,
    expenseRatio,
  };
}

let cachedRaw = null;
let cachedTransactions = INITIAL_TRANSACTIONS;

/**
 * Mengembalikan snapshot transaksi tersimpan untuk useSyncExternalStore.
 */
export function getTransactionsSnapshot() {
  if (typeof window === "undefined") {
    return INITIAL_TRANSACTIONS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedTransactions = INITIAL_TRANSACTIONS;
      return cachedTransactions;
    }
    if (raw === cachedRaw) {
      return cachedTransactions;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      cachedRaw = raw;
      cachedTransactions = parsed;
      return cachedTransactions;
    }
    return INITIAL_TRANSACTIONS;
  } catch {
    return INITIAL_TRANSACTIONS;
  }
}

/**
 * Snapshot server untuk SSR tanpa hydration mismatch.
 */
export function getServerTransactionsSnapshot() {
  return INITIAL_TRANSACTIONS;
}

/**
 * Listener perubahan transaksi di localStorage untuk useSyncExternalStore.
 */
export function subscribeTransactions(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("storage", callback);
  window.addEventListener("kasku-transactions-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("kasku-transactions-change", callback);
  };
}

/**
 * Membaca daftar transaksi dari localStorage dengan fallback data contoh awal.
 */
export function loadTransactions() {
  return getTransactionsSnapshot();
}

/**
 * Menyimpan daftar transaksi ke localStorage secara immutable.
 */
export function saveTransactions(transactions) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(transactions);
    cachedRaw = serialized;
    cachedTransactions = transactions;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event("kasku-transactions-change"));
  } catch {
    // Abaikan jika kuota storage penuh atau dibatasi mode privat
  }
}

/**
 * Mengembalikan data transaksi ke 5 contoh awal sesuai PRD.
 */
export function resetTransactionsToSample() {
  saveTransactions(INITIAL_TRANSACTIONS);
  return INITIAL_TRANSACTIONS;
}

/**
 * Mengunduh rekap transaksi ke file CSV yang kompatibel dengan Excel/Sheets.
 */
export function exportTransactionsToCsv(transactions) {
  if (typeof window === "undefined" || !transactions.length) return;

  const escapeCsv = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const headers = ["ID", "Tanggal", "Judul", "Jenis", "Kategori", "Nominal", "Catatan"];
  const rows = transactions.map((tx) => [
    escapeCsv(tx.id),
    escapeCsv(tx.date),
    escapeCsv(tx.title),
    escapeCsv(tx.type === "income" ? "Pemasukan" : "Pengeluaran"),
    escapeCsv(tx.category),
    tx.amount,
    escapeCsv(tx.note || ""),
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `kasku-catatan-keuangan-${getTodayIsoDate()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
