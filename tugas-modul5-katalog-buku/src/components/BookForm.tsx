"use client";

import { useActionState, useEffect, useRef } from "react";
import { createBook, type ActionState } from "@/app/actions";
import { BookFields } from "./BookFields";
import styles from "./Catalog.module.css";

const initialState: ActionState = {
  status: "idle",
  message: "",
};

export function BookForm() {
  const [state, formAction, isPending] = useActionState(
    createBook,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <section className={styles.panel} aria-labelledby="add-book-heading">
      <div className={styles.panelHeader}>
        <h2 id="add-book-heading" className={styles.panelTitle}>
          Tambah Buku Baru
        </h2>
        <span className={styles.panelTag}>Create</span>
      </div>

      <form ref={formRef} action={formAction} className={styles.form} noValidate>
        <BookFields idPrefix="create" />

        {state.status !== "idle" && state.message && (
          <div
            role="status"
            className={`${styles.alert} ${
              state.status === "error"
                ? styles.alertError
                : styles.alertSuccess
            }`}
          >
            {state.message}
          </div>
        )}

        <button type="submit" disabled={isPending} className={styles.btnPrimary}>
          {isPending ? "Menyimpan..." : "+ Tambah ke Katalog"}
        </button>
      </form>
    </section>
  );
}
