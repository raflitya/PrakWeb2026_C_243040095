"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import styles from "./KatalogFilmClient.module.css";

const GENRE_FILTER = [
  "Semua",
  "Sci-Fi",
  "Animasi",
  "Drama",
  "Aksi",
  "Thriller",
  "Komedi",
];

const GENRE_PILIHAN = GENRE_FILTER.filter((g) => g !== "Semua");

const STATUS_FILTER = [
  { value: "semua", label: "Semua Status" },
  { value: "watched", label: "Sudah Ditonton" },
  { value: "watchlist", label: "Watchlist" },
];

const FORM_AWAL = {
  judul: "",
  sutradara: "",
  genre: "Sci-Fi",
  tahun: "",
  rating: "",
  sinopsis: "",
};

export default function KatalogFilmClient() {
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [cari, setCari] = useState("");
  const [filterGenre, setFilterGenre] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("semua");
  const [formTambah, setFormTambah] = useState(FORM_AWAL);
  const [editingId, setEditingId] = useState(null);
  const [formEdit, setFormEdit] = useState(FORM_AWAL);
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  const muatFilm = useCallback(
    async (
      kata = cari,
      genre = filterGenre,
      status = filterStatus
    ) => {
      setLoading(true);
      setPesanError("");
      try {
        const params = new URLSearchParams();
        if (kata.trim()) params.set("cari", kata.trim());
        if (genre !== "Semua") params.set("genre", genre);
        if (status !== "semua") params.set("status", status);

        const query = params.toString();
        const res = await fetch(`/api/films${query ? `?${query}` : ""}`);
        const json = await res.json();

        if (!res.ok) {
          throw new Error(json.pesan || "Gagal memuat katalog film.");
        }

        setDaftarFilm(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [cari, filterGenre, filterStatus]
  );

  useEffect(() => {
    let aktif = true;

    async function ambilAwal() {
      try {
        const res = await fetch("/api/films");
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.pesan || "Gagal memuat katalog film.");
        }
        if (aktif) {
          setDaftarFilm(json.data);
        }
      } catch (err) {
        if (aktif) {
          setPesanError(err.message);
        }
      } finally {
        if (aktif) {
          setLoading(false);
        }
      }
    }

    ambilAwal();
    return () => {
      aktif = false;
    };
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch("/api/films", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: formTambah.judul,
          sutradara: formTambah.sutradara,
          genre: formTambah.genre,
          tahun: Number(formTambah.tahun),
          rating: formTambah.rating === "" ? NaN : Number(formTambah.rating),
          sinopsis: formTambah.sinopsis,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menambahkan film.");
        return;
      }

      setFormTambah(FORM_AWAL);
      setPesanSukses(json.pesan || "Film berhasil ditambahkan.");
      await muatFilm(cari, filterGenre, filterStatus);
    } catch {
      setPesanError("Terjadi kesalahan jaringan saat menambah film.");
    }
  }

  async function handleToggleStatus(film) {
    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch(`/api/films/${film.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sudahDitonton: !film.sudahDitonton }),
      });

      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal memperbarui status film.");
        return;
      }

      setPesanSukses(
        `Status "${film.judul}" diubah menjadi ${
          !film.sudahDitonton ? "Sudah Ditonton" : "Watchlist"
        }.`
      );
      await muatFilm(cari, filterGenre, filterStatus);
    } catch {
      setPesanError("Terjadi kesalahan saat mengubah status film.");
    }
  }

  function mulaiEdit(film) {
    setEditingId(film.id);
    setFormEdit({
      judul: film.judul,
      sutradara: film.sutradara,
      genre: film.genre,
      tahun: String(film.tahun),
      rating: String(film.rating),
      sinopsis: film.sinopsis || "",
    });
    setPesanError("");
    setPesanSukses("");
  }

  async function handleSimpanEdit(e, id) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch(`/api/films/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: formEdit.judul,
          sutradara: formEdit.sutradara,
          genre: formEdit.genre,
          tahun: Number(formEdit.tahun),
          rating: formEdit.rating === "" ? NaN : Number(formEdit.rating),
          sinopsis: formEdit.sinopsis,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal memperbarui data film.");
        return;
      }

      setEditingId(null);
      setPesanSukses(json.pesan || "Data film berhasil diperbarui.");
      await muatFilm(cari, filterGenre, filterStatus);
    } catch {
      setPesanError("Terjadi kesalahan saat menyimpan perubahan.");
    }
  }

  async function handleHapus(film) {
    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch(`/api/films/${film.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menghapus film.");
        return;
      }

      if (editingId === film.id) setEditingId(null);
      setPesanSukses(json.pesan || "Film berhasil dihapus.");
      await muatFilm(cari, filterGenre, filterStatus);
    } catch {
      setPesanError("Terjadi kesalahan saat menghapus film.");
    }
  }

  const totalDitonton = daftarFilm.filter((f) => f.sudahDitonton).length;
  const totalWatchlist = daftarFilm.length - totalDitonton;
  const rataRating =
    daftarFilm.length > 0
      ? (
          daftarFilm.reduce((sum, f) => sum + Number(f.rating), 0) /
          daftarFilm.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className={styles.wrapper}>
      {/* Hero & KPI */}
      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>Client Component • REST API CRUD</span>
          <h1 className={styles.title}>Katalog Film Pribadi</h1>
          <p className={styles.subtitle}>
            Kelola daftar film favorit dan watchlist melalui endpoint{" "}
            <code>/api/films</code> dan <code>/api/films/[id]</code>, atau{" "}
            <Link href="/eksplor" className={styles.inlineLink}>
              eksplorasi film Studio Ghibli →
            </Link>
          </p>
        </div>

        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <span className={styles.kpiValue}>{daftarFilm.length}</span>
            <span className={styles.kpiLabel}>Total Film</span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiValue}>{totalDitonton}</span>
            <span className={styles.kpiLabel}>Sudah Ditonton</span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiValue}>{totalWatchlist}</span>
            <span className={styles.kpiLabel}>Watchlist</span>
          </div>
          <div className={`${styles.kpiCard} ${styles.kpiGold}`}>
            <span className={styles.kpiValue}>★ {rataRating}</span>
            <span className={styles.kpiLabel}>Rata-Rata</span>
          </div>
        </div>
      </section>

      {/* Form Tambah Film */}
      <form onSubmit={handleTambah} className={styles.formCard} noValidate>
        <div className={styles.formHeader}>
          <h2 className={styles.sectionTitle}>
            Tambah Film Baru <span className={styles.methodBadge}>POST /api/films</span>
          </h2>
        </div>

        <div className={styles.formGrid}>
          <input
            type="text"
            placeholder="Judul film (mis. Inception)"
            value={formTambah.judul}
            onChange={(e) =>
              setFormTambah((prev) => ({ ...prev, judul: e.target.value }))
            }
            className={styles.input}
            aria-label="Judul film"
          />
          <input
            type="text"
            placeholder="Sutradara (mis. Christopher Nolan)"
            value={formTambah.sutradara}
            onChange={(e) =>
              setFormTambah((prev) => ({ ...prev, sutradara: e.target.value }))
            }
            className={styles.input}
            aria-label="Sutradara"
          />
          <select
            value={formTambah.genre}
            onChange={(e) =>
              setFormTambah((prev) => ({ ...prev, genre: e.target.value }))
            }
            className={styles.input}
            aria-label="Genre"
          >
            {GENRE_PILIHAN.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Tahun (mis. 2010)"
            value={formTambah.tahun}
            onChange={(e) =>
              setFormTambah((prev) => ({ ...prev, tahun: e.target.value }))
            }
            className={styles.input}
            aria-label="Tahun rilis"
          />
          <input
            type="number"
            step="0.1"
            placeholder="Rating (0 - 10)"
            value={formTambah.rating}
            onChange={(e) =>
              setFormTambah((prev) => ({ ...prev, rating: e.target.value }))
            }
            className={styles.input}
            aria-label="Rating film"
          />
          <input
            type="text"
            placeholder="Sinopsis singkat (opsional)"
            value={formTambah.sinopsis}
            onChange={(e) =>
              setFormTambah((prev) => ({ ...prev, sinopsis: e.target.value }))
            }
            className={`${styles.input} ${styles.spanTwo}`}
            aria-label="Sinopsis singkat"
          />
          <button type="submit" className={styles.primaryBtn}>
            + Tambah Film
          </button>
        </div>
      </form>

      {/* Filter & Pencarian */}
      <section className={styles.filterSection}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            muatFilm(cari, filterGenre, filterStatus);
          }}
          className={styles.searchRow}
        >
          <input
            type="text"
            placeholder="Cari judul atau nama sutradara..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className={styles.searchInput}
            aria-label="Cari film"
          />
          <button type="submit" className={styles.purpleBtn}>
            Cari
          </button>
          {(cari || filterGenre !== "Semua" || filterStatus !== "semua") && (
            <button
              type="button"
              onClick={() => {
                setCari("");
                setFilterGenre("Semua");
                setFilterStatus("semua");
                muatFilm("", "Semua", "semua");
              }}
              className={styles.ghostBtn}
            >
              Reset
            </button>
          )}
        </form>

        <div className={styles.filterPillsRow}>
          <div className={styles.pillGroup} role="group" aria-label="Filter genre">
            {GENRE_FILTER.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => {
                  setFilterGenre(genre);
                  muatFilm(cari, genre, filterStatus);
                }}
                className={`${styles.pill} ${
                  filterGenre === genre ? styles.pillActive : ""
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          <div className={styles.pillGroup} role="group" aria-label="Filter status">
            {STATUS_FILTER.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => {
                  setFilterStatus(item.value);
                  muatFilm(cari, filterGenre, item.value);
                }}
                className={`${styles.pill} ${
                  filterStatus === item.value ? styles.pillGoldActive : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Alert Feedback */}
      {pesanError && (
        <div className={styles.alertError} role="alert">
          {pesanError}
        </div>
      )}
      {pesanSukses && (
        <div className={styles.alertSuccess} role="status">
          {pesanSukses}
        </div>
      )}

      {/* Daftar Film */}
      {loading ? (
        <div className={styles.grid}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`skeleton ${styles.skeletonCard}`} />
          ))}
        </div>
      ) : daftarFilm.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Tidak ada film yang cocok dengan pencarian atau filter saat ini.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {daftarFilm.map((film) => {
            const sedangEdit = editingId === film.id;

            return (
              <article key={film.id} className={styles.card}>
                {sedangEdit ? (
                  <form
                    onSubmit={(e) => handleSimpanEdit(e, film.id)}
                    className={styles.editForm}
                    noValidate
                  >
                    <div className={styles.editHeader}>
                      <span className={styles.methodBadge}>
                        Edit Film #{film.id} (PATCH)
                      </span>
                    </div>
                    <input
                      type="text"
                      value={formEdit.judul}
                      onChange={(e) =>
                        setFormEdit((prev) => ({ ...prev, judul: e.target.value }))
                      }
                      placeholder="Judul film"
                      className={styles.input}
                    />
                    <div className={styles.editTwoCol}>
                      <input
                        type="text"
                        value={formEdit.sutradara}
                        onChange={(e) =>
                          setFormEdit((prev) => ({
                            ...prev,
                            sutradara: e.target.value,
                          }))
                        }
                        placeholder="Sutradara"
                        className={styles.input}
                      />
                      <select
                        value={formEdit.genre}
                        onChange={(e) =>
                          setFormEdit((prev) => ({ ...prev, genre: e.target.value }))
                        }
                        className={styles.input}
                      >
                        {GENRE_PILIHAN.map((genre) => (
                          <option key={genre} value={genre}>
                            {genre}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className={styles.editTwoCol}>
                      <input
                        type="number"
                        value={formEdit.tahun}
                        onChange={(e) =>
                          setFormEdit((prev) => ({ ...prev, tahun: e.target.value }))
                        }
                        placeholder="Tahun"
                        className={styles.input}
                      />
                      <input
                        type="number"
                        step="0.1"
                        value={formEdit.rating}
                        onChange={(e) =>
                          setFormEdit((prev) => ({ ...prev, rating: e.target.value }))
                        }
                        placeholder="Rating"
                        className={styles.input}
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={formEdit.sinopsis}
                      onChange={(e) =>
                        setFormEdit((prev) => ({
                          ...prev,
                          sinopsis: e.target.value,
                        }))
                      }
                      placeholder="Sinopsis singkat"
                      className={styles.input}
                    />
                    <div className={styles.cardActions}>
                      <button type="submit" className={styles.primaryBtn}>
                        Simpan Perubahan
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className={styles.ghostBtn}
                      >
                        Batal
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className={styles.cardTop}>
                      <div className={styles.badgeRow}>
                        <span className={styles.genreBadge}>{film.genre}</span>
                        <span
                          className={
                            film.sudahDitonton
                              ? styles.statusWatched
                              : styles.statusWatchlist
                          }
                        >
                          {film.sudahDitonton ? "Sudah Ditonton" : "Watchlist"}
                        </span>
                      </div>
                      <span className={styles.ratingBadge}>★ {film.rating}</span>
                    </div>

                    <div className={styles.cardBody}>
                      <h3 className={styles.cardTitle}>{film.judul}</h3>
                      <p className={styles.cardMeta}>
                        {film.sutradara} • {film.tahun}
                      </p>
                      <p className={styles.cardSynopsis}>
                        {film.sinopsis || "Belum ada sinopsis untuk film ini."}
                      </p>
                    </div>

                    <div className={styles.cardActions}>
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(film)}
                        className={styles.actionBtn}
                      >
                        {film.sudahDitonton
                          ? "Pindah ke Watchlist"
                          : "Tandai Sudah Ditonton"}
                      </button>
                      <button
                        type="button"
                        onClick={() => mulaiEdit(film)}
                        className={styles.actionBtn}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleHapus(film)}
                        className={styles.deleteBtn}
                      >
                        Hapus
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
