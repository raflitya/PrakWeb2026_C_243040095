"use client";

import Link from "next/link";
import styles from "./detail.module.css";

export default function ErrorDetailFilm({ error, reset }) {
  return (
    <div className={styles.errorBox}>
      <h2 className={styles.errorTitle}>Gagal Memuat Detail Film</h2>
      <p className={styles.errorText}>
        {error?.message || "Terjadi gangguan saat mengambil detail film."}
      </p>
      <div className={styles.errorActions}>
        <button type="button" onClick={() => reset()} className={styles.retryBtn}>
          Muat Ulang
        </button>
        <Link href="/eksplor" className={styles.backBtn}>
          Kembali ke Eksplorasi
        </Link>
      </div>
    </div>
  );
}
