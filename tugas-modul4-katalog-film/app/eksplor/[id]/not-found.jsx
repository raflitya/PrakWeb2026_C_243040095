import Link from "next/link";
import styles from "./detail.module.css";

export default function FilmPublikNotFound() {
  return (
    <div className={styles.errorBox}>
      <span className={styles.goldPill}>404 Not Found</span>
      <h2 className={styles.notFoundTitle}>Film Publik Tidak Ditemukan</h2>
      <p className={styles.errorText}>
        ID film yang Anda cari tidak tersedia di katalog Studio Ghibli API.
      </p>
      <Link href="/eksplor" className={styles.retryBtn}>
        Kembali ke Eksplorasi Publik
      </Link>
    </div>
  );
}
