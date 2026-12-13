"use client";

import styles from "./Catalog.module.css";

const BOOK_CATEGORIES = [
  "Fiksi",
  "Teknologi",
  "Sains",
  "Sejarah",
  "Bisnis",
  "Pengembangan Diri",
  "Umum",
];

type BookFieldsProps = {
  idPrefix: string;
  defaultValues?: {
    title?: string;
    author?: string;
    category?: string;
    year?: number;
    available?: boolean;
  };
};

export function BookFields({ idPrefix, defaultValues }: BookFieldsProps) {
  return (
    <>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${idPrefix}-title`}>
          Judul Buku
        </label>
        <input
          id={`${idPrefix}-title`}
          name="title"
          type="text"
          className={styles.input}
          placeholder="Contoh: Laskar Pelangi"
          defaultValue={defaultValues?.title ?? ""}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${idPrefix}-author`}>
          Penulis
        </label>
        <input
          id={`${idPrefix}-author`}
          name="author"
          type="text"
          className={styles.input}
          placeholder="Contoh: Andrea Hirata"
          defaultValue={defaultValues?.author ?? ""}
        />
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${idPrefix}-category`}>
            Kategori
          </label>
          <select
            id={`${idPrefix}-category`}
            name="category"
            className={styles.select}
            defaultValue={defaultValues?.category ?? "Fiksi"}
          >
            {BOOK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${idPrefix}-year`}>
            Tahun
          </label>
          <input
            id={`${idPrefix}-year`}
            name="year"
            type="number"
            min={1000}
            max={2100}
            className={styles.input}
            placeholder="2024"
            defaultValue={defaultValues?.year ?? new Date().getFullYear()}
          />
        </div>
      </div>

      <label className={styles.checkboxLabel}>
        <input
          name="available"
          type="checkbox"
          className={styles.checkbox}
          defaultChecked={defaultValues?.available ?? true}
        />
        <span>Buku tersedia untuk dipinjam</span>
      </label>
    </>
  );
}
