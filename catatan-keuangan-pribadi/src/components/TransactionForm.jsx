"use client";

import { useState } from "react";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  getTodayIsoDate,
  validateTransactionInput,
} from "@/lib/finance";

export default function TransactionForm({ editingTransaction, onSave, onCancelEdit }) {
  const [type, setType] = useState(editingTransaction?.type || "expense");
  const [title, setTitle] = useState(editingTransaction?.title || "");
  const [amount, setAmount] = useState(
    editingTransaction?.amount ? String(editingTransaction.amount) : ""
  );
  const [category, setCategory] = useState(
    editingTransaction?.category || EXPENSE_CATEGORIES[0]
  );
  const [date, setDate] = useState(editingTransaction?.date || getTodayIsoDate());
  const [note, setNote] = useState(editingTransaction?.note || "");
  const [errorMessage, setErrorMessage] = useState("");

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const nextList = nextType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    if (!nextList.includes(category)) {
      setCategory(nextList[0]);
    }
    setErrorMessage("");
  };

  const validation = validateTransactionInput({
    title,
    type,
    category,
    amount,
    date,
    note,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validation.valid) {
      setErrorMessage(validation.message);
      return;
    }

    const payload = {
      id:
        editingTransaction?.id ||
        `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: title.trim(),
      type,
      category,
      amount: Math.round(Number(amount)),
      date,
      note: note.trim(),
    };

    onSave(payload);

    if (!editingTransaction) {
      setTitle("");
      setAmount("");
      setNote("");
      setDate(getTodayIsoDate());
    }
    setErrorMessage("");
  };

  return (
    <section className="card" aria-label="Formulir Catatan Transaksi">
      <h2 className="section-title">
        {editingTransaction ? "Edit Transaksi" : "Catat Transaksi Baru"}
      </h2>
      <p className="section-subtitle">
        {editingTransaction
          ? "Perbarui rincian transaksi yang dipilih."
          : "Tambahkan pemasukan atau pengeluaran harian Anda."}
      </p>

      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="type-toggle" role="group" aria-label="Jenis Transaksi">
          <button
            type="button"
            className={`type-btn type-btn-expense ${type === "expense" ? "active" : ""}`}
            onClick={() => handleTypeChange("expense")}
          >
            Pengeluaran
          </button>
          <button
            type="button"
            className={`type-btn type-btn-income ${type === "income" ? "active" : ""}`}
            onClick={() => handleTypeChange("income")}
          >
            Pemasukan
          </button>
        </div>

        <div className="field">
          <div className="field-header">
            <label htmlFor="tx-title">Judul Transaksi</label>
            <span className="char-count">{title.trim().length}/60</span>
          </div>
          <input
            id="tx-title"
            type="text"
            className="input"
            placeholder="Contoh: Makan siang, Gaji bulanan"
            maxLength={65}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrorMessage("");
            }}
          />
        </div>

        <div className="field-row">
          <div className="field">
            <div className="field-header">
              <label htmlFor="tx-amount">Nominal (Rp)</label>
            </div>
            <input
              id="tx-amount"
              type="number"
              min="1"
              step="1"
              className="input"
              placeholder="50000"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setErrorMessage("");
              }}
            />
          </div>

          <div className="field">
            <div className="field-header">
              <label htmlFor="tx-date">Tanggal</label>
            </div>
            <input
              id="tx-date"
              type="date"
              className="input"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setErrorMessage("");
              }}
            />
          </div>
        </div>

        <div className="field">
          <div className="field-header">
            <label htmlFor="tx-category">Kategori</label>
          </div>
          <select
            id="tx-category"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <div className="field-header">
            <label htmlFor="tx-note">Catatan (Opsional)</label>
            <span className="char-count">{note.trim().length}/120</span>
          </div>
          <input
            id="tx-note"
            type="text"
            className="input"
            placeholder="Keterangan singkat..."
            maxLength={120}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        {errorMessage ? (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-gold"
            style={{ flex: 1 }}
            disabled={!validation.valid}
          >
            {editingTransaction ? "Simpan Perubahan" : "Simpan Transaksi"}
          </button>
          {editingTransaction ? (
            <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
              Batal
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}
