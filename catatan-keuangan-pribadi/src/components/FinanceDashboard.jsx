"use client";

import { useState, useSyncExternalStore } from "react";
import {
  exportTransactionsToCsv,
  getServerTransactionsSnapshot,
  getTransactionsSnapshot,
  resetTransactionsToSample,
  saveTransactions,
  subscribeTransactions,
} from "@/lib/finance";
import SummaryCards from "@/components/SummaryCards";
import TransactionForm from "@/components/TransactionForm";
import TransactionList from "@/components/TransactionList";

export default function FinanceDashboard() {
  const transactions = useSyncExternalStore(
    subscribeTransactions,
    getTransactionsSnapshot,
    getServerTransactionsSnapshot
  );
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  const handleSaveTransaction = (payload) => {
    const exists = transactions.some((item) => item.id === payload.id);
    const updated = exists
      ? transactions.map((item) => (item.id === payload.id ? payload : item))
      : [payload, ...transactions];

    saveTransactions(updated);
    setEditingTransaction(null);
    setStatusMessage(exists ? "Transaksi diperbarui." : "Transaksi baru ditambahkan.");
  };

  const handleDeleteTransaction = (id) => {
    const updated = transactions.filter((item) => item.id !== id);
    saveTransactions(updated);
    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
    setStatusMessage("Transaksi dihapus.");
  };

  const handleExportCsv = () => {
    exportTransactionsToCsv(transactions);
    setStatusMessage(`Berhasil mengekspor ${transactions.length} transaksi ke CSV.`);
  };

  const handleResetSample = () => {
    resetTransactionsToSample();
    setEditingTransaction(null);
    setStatusMessage("Data contoh awal telah dipulihkan.");
  };

  return (
    <>
      <SummaryCards transactions={transactions} />

      <div
        className="card"
        style={{
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
          padding: "14px 20px",
        }}
      >
        <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>
          {statusMessage || "Data tersimpan otomatis di browser Anda (localStorage)."}
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn btn-purple"
            onClick={handleExportCsv}
            disabled={transactions.length === 0}
          >
            Ekspor CSV
          </button>
          <button type="button" className="btn btn-ghost" onClick={handleResetSample}>
            Reset Contoh Data
          </button>
        </div>
      </div>

      <div className="workspace-grid">
        <TransactionForm
          key={editingTransaction ? editingTransaction.id : "new-transaction"}
          editingTransaction={editingTransaction}
          onSave={handleSaveTransaction}
          onCancelEdit={() => setEditingTransaction(null)}
        />
        <TransactionList
          transactions={transactions}
          editingId={editingTransaction?.id}
          onEdit={(tx) => setEditingTransaction(tx)}
          onDelete={handleDeleteTransaction}
        />
      </div>
    </>
  );
}
