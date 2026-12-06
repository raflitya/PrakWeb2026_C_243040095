import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./detail.module.css";

export default async function DetailFilmPublikPage({ params }) {
  const { id } = await params;

  const res = await fetch(
    `https://ghibliapi.vercel.app/films/${encodeURIComponent(id)}`,
    { cache: "no-store" }
  );

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error(
      `Gagal memuat detail film dari API publik (HTTP ${res.status}).`
    );
  }

  const film = await res.json();

  return (
    <article className={styles.wrapper}>
      <div className={styles.topBar}>
        <Link href="/eksplor" className={styles.backBtn}>
          ← Kembali ke Eksplorasi Publik
        </Link>
        <span className={styles.badge}>Detail Film [id] • Server Component</span>
      </div>

      <div className={styles.card}>
        {film.movie_banner && (
          <div className={styles.bannerWrap}>
            <Image
              src={film.movie_banner}
              alt={`Banner ${film.title}`}
              width={1120}
              height={220}
              className={styles.banner}
            />
          </div>
        )}

        <div className={styles.content}>
          <div className={styles.posterCol}>
            <Image
              src={film.image}
              alt={`Poster ${film.title}`}
              width={220}
              height={330}
              className={styles.poster}
            />
          </div>

          <div className={styles.infoCol}>
            <div className={styles.pillRow}>
              <span className={styles.goldPill}>★ Skor RT: {film.rt_score}%</span>
              <span className={styles.purplePill}>{film.release_date}</span>
              <span className={styles.purplePill}>{film.running_time} menit</span>
            </div>

            <h1 className={styles.title}>{film.title}</h1>
            <p className={styles.originalTitle}>
              {film.original_title} ({film.original_title_romanised})
            </p>

            <div className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Sutradara</span>
                <span className={styles.metaValue}>{film.director}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Produser</span>
                <span className={styles.metaValue}>{film.producer}</span>
              </div>
            </div>

            <div className={styles.synopsisBox}>
              <h2 className={styles.synopsisHeading}>Sinopsis</h2>
              <p className={styles.synopsisText}>{film.description}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
