"use client";

import { useState } from "react";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  formatDateId,
  formatRupiah,
} from "@/lib/finance";

const ALL_CATEGORIES = Array.from(
  new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])
);

export default function TransactionList({ transactions, onEdit, onDelete, editingId }) {
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTransactions = [...transactions]
    .filter((tx) => {
      if (typeFilter !== "all" && tx.type !== typeFilter) return false;
      if (categoryFilter !== "all" && tx.category !== categoryFilter) return false;
      if (normalizedQuery) {
        const hay = `${tx.title} ${tx.category} ${tx.note || ""}`.toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const hasActiveFilter =
    typeFilter !== "all" || categoryFilter !== "all" || normalizedQuery.length > 0;

  const resetFilters = () => {
    setTypeFilter("all");
    setCategoryFilter("all");
    setSearchQuery("");
  };

  return (
    <section className="card" aria-label="Daftar Riwayat Transaksi">
      <div className="list-header">
        <div>
          <h2 className="section-title">Riwayat Transaksi</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Menampilkan {filteredTransactions.length} dari {transactions.length} catatan
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter Jenis Transaksi">
          {[
            { key: "all", label: "Semua" },
            { key: "income", label: "Pemasukan" },
            { key: "expense", label: "Pengeluaran" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={typeFilter === tab.key}
              className={`filter-tab ${typeFilter === tab.key ? "active" : ""}`}
              onClick={() => setTypeFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-controls">
        <input
          type="search"
          className="input"
          placeholder="Cari judul atau catatan transaksi..."
          aria-label="Cari transaksi"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          className="select"
          aria-label="Filter kategori"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">Semua Kategori</option>
          {ALL_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="empty-state">
          <strong>
            {hasActiveFilter ? "Tidak ada transaksi yang cocok" : "Belum ada transaksi"}
          </strong>
          <p style={{ marginBottom: hasActiveFilter ? "12px" : 0 }}>
            {hasActiveFilter
              ? "Ubah kata kunci pencarian atau pilih kategori lain."
              : "Silakan tambahkan pemasukan atau pengeluaran pertama Anda melalui formulir."}
          </p>
          {hasActiveFilter ? (
            <button type="button" className="btn btn-purple" onClick={resetFilters}>
              Reset Filter
            </button>
          ) : null}
        </div>
      ) : (
        <div className="tx-list">
          {filteredTransactions.map((tx) => {
            const isIncome = tx.type === "income";
            const isEditing = tx.id === editingId;

            return (
              <article
                key={tx.id}
                className="tx-item"
                style={
                  isEditing
                    ? { borderColor: "var(--gold)", background: "var(--gold-tint)" }
                    : undefined
                }
              >
                <div className="tx-info">
                  <div className="tx-title-row">
                    <span className="tx-title">{tx.title}</span>
                    <span className="tx-badge">{tx.category}</span>
                  </div>
                  <div className="tx-meta">
                    {formatDateId(tx.date)}
                    {tx.note ? ` \u2022 ${tx.note}` : ""}
                  </div>
                </div>

                <div className="tx-right">
                  <div className={`tx-amount ${isIncome ? "value-income" : "value-expense"}`}>
                    {isIncome ? "+" : "-"} {formatRupiah(tx.amount)}
                  </div>
                  <div className="tx-actions">
                    <button
                      type="button"
                      className="icon-btn btn-purple"
                      onClick={() => onEdit(tx)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="icon-btn btn-danger"
                      onClick={() => onDelete(tx.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
