"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import {
  deleteBook,
  toggleBookAvailability,
  updateBook,
  type ActionState,
} from "@/app/actions";
import { BookFields } from "./BookFields";
import styles from "./Catalog.module.css";

export type BookItem = {
  id: number;
  title: string;
  author: string;
  category: string;
  year: number;
  available: boolean;
  createdAt: string;
};

const initialEditState: ActionState = {
  status: "idle",
  message: "",
};

function EditBookModal({
  book,
  onClose,
}: {
  book: BookItem;
  onClose: () => void;
}) {
  const [state, formAction, isPending] = useActionState(
    updateBook,
    initialEditState
  );

  useEffect(() => {
    if (state.status === "success") {
      onClose();
    }
  }, [state, onClose]);

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-book-heading"
    >
      <div className={styles.modalCard}>
        <div className={styles.panelHeader}>
          <h2 id="edit-book-heading" className={styles.panelTitle}>
            Edit Data Buku
          </h2>
          <span className={styles.panelTag}>Update</span>
        </div>

        <form action={formAction} className={styles.form} noValidate>
          <input type="hidden" name="id" value={book.id} />

          <BookFields
            idPrefix={`edit-${book.id}`}
            defaultValues={{
              title: book.title,
              author: book.author,
              category: book.category,
              year: book.year,
              available: book.available,
            }}
          />

          {state.status === "error" && state.message && (
            <div role="alert" className={`${styles.alert} ${styles.alertError}`}>
              {state.message}
            </div>
          )}

          <div className={styles.modalActions}>
            <button
              type="button"
              onClick={onClose}
              className={styles.btnSecondary}
              disabled={isPending}
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isPending}
              className={styles.btnGold}
            >
              {isPending ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function BookList({
  books,
  keyword,
}: {
  books: BookItem[];
  keyword: string;
}) {
  const [editingBook, setEditingBook] = useState<BookItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<ActionState | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleToggle(book: BookItem) {
    startTransition(async () => {
      const result = await toggleBookAvailability(book.id, book.available);
      setFeedback(result);
    });
  }

  function handleDelete(id: number) {
    startTransition(async () => {
      const result = await deleteBook(id);
      setConfirmDeleteId(null);
      setFeedback(result);
    });
  }

  return (
    <>
      {feedback?.message && (
        <div
          role="status"
          className={`${styles.alert} ${
            feedback.status === "error"
              ? styles.alertError
              : styles.alertSuccess
          }`}
        >
          {feedback.message}
        </div>
      )}

      {books.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyStateTitle}>
            {keyword
              ? `Tidak ada buku yang cocok dengan "${keyword}"`
              : "Belum ada buku di katalog"}
          </p>
          <p className={styles.emptyStateHint}>
            {keyword
              ? "Coba kata kunci judul, penulis, atau kategori lain, atau klik Reset."
              : "Gunakan formulir di samping untuk menambahkan koleksi buku pertama Anda."}
          </p>
        </div>
      ) : (
        <div className={styles.bookList}>
          {books.map((book) => (
            <article key={book.id} className={styles.bookCard}>
              <div className={styles.bookInfo}>
                <div className={styles.bookTitleRow}>
                  <h3 className={styles.bookTitle}>{book.title}</h3>
                </div>
                <p className={styles.bookAuthor}>oleh {book.author}</p>

                <div className={styles.badgeRow}>
                  <span className={styles.badgeCategory}>{book.category}</span>
                  <span className={styles.badgeYear}>{book.year}</span>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleToggle(book)}
                    title="Klik untuk mengubah status ketersediaan"
                    className={`${styles.statusToggle} ${
                      book.available
                        ? styles.statusAvailable
                        : styles.statusBorrowed
                    }`}
                  >
                    {book.available ? "Tersedia" : "Dipinjam"}
                  </button>
                </div>

                <p className={styles.bookTimestamp}>
                  Ditambahkan: {book.createdAt}
                </p>
              </div>

              <div className={styles.bookActions}>
                <button
                  type="button"
                  onClick={() => setEditingBook(book)}
                  className={styles.btnSecondary}
                  disabled={isPending}
                >
                  Edit
                </button>

                {confirmDeleteId === book.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleDelete(book.id)}
                      className={styles.btnDanger}
                      disabled={isPending}
                    >
                      {isPending ? "..." : "Ya, Hapus"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className={styles.btnSecondary}
                      disabled={isPending}
                    >
                      Batal
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(book.id)}
                    className={styles.btnDanger}
                    disabled={isPending}
                  >
                    Hapus
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {editingBook && (
        <EditBookModal
          key={editingBook.id}
          book={editingBook}
          onClose={() => setEditingBook(null)}
        />
      )}
    </>
  );
}
