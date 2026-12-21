"use client";

import { useState, useSyncExternalStore } from "react";
import {
  getServerTransactionsSnapshot,
  getTransactionsSnapshot,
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

  const handleSaveTransaction = (payload) => {
    const exists = transactions.some((item) => item.id === payload.id);
    const updated = exists
      ? transactions.map((item) => (item.id === payload.id ? payload : item))
      : [payload, ...transactions];

    saveTransactions(updated);
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = (id) => {
    const updated = transactions.filter((item) => item.id !== id);
    saveTransactions(updated);
    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
  };

  return (
    <>
      <SummaryCards transactions={transactions} />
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
