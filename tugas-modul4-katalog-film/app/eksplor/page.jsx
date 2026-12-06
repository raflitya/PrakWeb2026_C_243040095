import Image from "next/image";
import Link from "next/link";
import styles from "./eksplor.module.css";

export default async function EksplorPublikPage() {
  const res = await fetch("https://ghibliapi.vercel.app/films", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(
      `Gagal mengambil data film dari Studio Ghibli API (HTTP ${res.status}).`
    );
  }

  const daftarFilm = await res.json();

  return (
    <section className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>Server Component • Public API</span>
          <h1 className={styles.title}>Eksplorasi Film Studio Ghibli</h1>
          <p className={styles.subtitle}>
            Data diambil secara asinkron di Server Component dari API publik
            gratis <code>ghibliapi.vercel.app/films</code>. Klik film untuk
            melihat detail <code>[id]</code>.
          </p>
        </div>
        <Link href="/" className={styles.backLink}>
          ← Kembali ke Katalog Saya
        </Link>
      </div>

      <div className={styles.grid}>
        {daftarFilm.map((film) => (
          <Link
            key={film.id}
            href={`/eksplor/${film.id}`}
            className={styles.card}
          >
            <div className={styles.posterWrap}>
              <Image
                src={film.image}
                alt={`Poster ${film.title}`}
                width={400}
                height={250}
                className={styles.poster}
              />
              <span className={styles.scoreBadge}>★ {film.rt_score}%</span>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.cardMeta}>
                <span>{film.release_date}</span>
                <span>{film.running_time} mnt</span>
              </div>
              <h2 className={styles.cardTitle}>{film.title}</h2>
              <p className={styles.director}>Sutradara: {film.director}</p>
              <p className={styles.desc}>{film.description}</p>
              <span className={styles.detailCta}>Lihat Detail Film →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
