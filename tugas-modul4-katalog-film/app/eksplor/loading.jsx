import styles from "./eksplor.module.css";

export default function LoadingEksplor() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.loadingBanner}>
        Sedang mengambil katalog film dari Studio Ghibli Public API...
      </div>
      <div className={styles.grid}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className={`skeleton ${styles.skeletonCard}`} />
        ))}
      </div>
    </section>
  );
}
