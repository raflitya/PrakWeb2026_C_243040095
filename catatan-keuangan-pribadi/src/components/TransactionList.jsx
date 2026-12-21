"use client";

import { formatDateId, formatRupiah } from "@/lib/finance";

export default function TransactionList({ transactions, onEdit, onDelete, editingId }) {
  const sortedTransactions = [...transactions].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <section className="card" aria-label="Daftar Riwayat Transaksi">
      <div className="list-header">
        <div>
          <h2 className="section-title">Riwayat Transaksi</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Menampilkan {sortedTransactions.length} catatan tersimpan di peramban
          </p>
        </div>
      </div>

      {sortedTransactions.length === 0 ? (
        <div className="empty-state">
          <strong>Belum ada transaksi</strong>
          <p>Silakan tambahkan pemasukan atau pengeluaran pertama Anda melalui formulir.</p>
        </div>
      ) : (
        <div className="tx-list">
          {sortedTransactions.map((tx) => {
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
