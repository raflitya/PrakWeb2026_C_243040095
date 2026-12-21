"use client";

import { calculateSummary, formatRupiah } from "@/lib/finance";

export default function SummaryCards({ transactions }) {
  const { totalIncome, totalExpense, balance, expenseRatio } =
    calculateSummary(transactions);

  const incomeCount = transactions.filter((item) => item.type === "income").length;
  const expenseCount = transactions.filter((item) => item.type === "expense").length;

  return (
    <section className="summary-grid" aria-label="Ringkasan Keuangan">
      <article className="card summary-card summary-card-balance">
        <div className="summary-label">Total Saldo</div>
        <div className={`summary-value ${balance >= 0 ? "value-gold" : "value-expense"}`}>
          {formatRupiah(balance)}
        </div>
        <div className="summary-meta">
          Rasio pengeluaran terhadap pemasukan: {expenseRatio}%
        </div>
        <div className="ratio-track" aria-hidden="true">
          <div className="ratio-fill" style={{ width: `${expenseRatio}%` }} />
        </div>
      </article>

      <article className="card summary-card">
        <div className="summary-label">Total Pemasukan</div>
        <div className="summary-value value-income">{formatRupiah(totalIncome)}</div>
        <div className="summary-meta">{incomeCount} transaksi masuk tercatat</div>
      </article>

      <article className="card summary-card">
        <div className="summary-label">Total Pengeluaran</div>
        <div className="summary-value value-expense">{formatRupiah(totalExpense)}</div>
        <div className="summary-meta">{expenseCount} transaksi keluar tercatat</div>
      </article>
    </section>
  );
}
