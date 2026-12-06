import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.brand}>
          <span className={styles.gold}>CineVault</span> — Katalog Film Next.js 16
        </p>
        <p className={styles.meta}>
          Rafli Tya Rahman (243040095) • Praktikum Pemrograman Web 2026
        </p>
      </div>
    </footer>
  );
}
