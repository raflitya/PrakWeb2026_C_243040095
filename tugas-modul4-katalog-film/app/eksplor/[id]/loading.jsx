import styles from "./detail.module.css";

export default function LoadingDetailFilm() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.loadingText}>
        Memuat detail informasi film dari API publik...
      </div>
      <div className={`skeleton ${styles.skeletonDetail}`} />
    </section>
  );
}
