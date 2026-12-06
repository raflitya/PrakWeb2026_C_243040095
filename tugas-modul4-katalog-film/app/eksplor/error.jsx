"use client";

import Link from "next/link";
import styles from "./eksplor.module.css";

export default function ErrorEksplor({ error, reset }) {
  return (
    <div className={styles.errorBox}>
      <h2 className={styles.errorTitle}>Gagal Memuat API Film Publik</h2>
      <p className={styles.errorMessage}>
        {error?.message || "Terjadi kesalahan saat menghubungi server API."}
      </p>
      <div className={styles.errorActions}>
        <button type="button" onClick={() => reset()} className={styles.retryBtn}>
          Coba Muat Ulang
        </button>
        <Link href="/" className={styles.backLink}>
          Kembali ke Katalog Saya
        </Link>
      </div>
    </div>
  );
}
