import Link from "next/link";
import { BookForm } from "@/components/BookForm";
import { BookList, type BookItem } from "@/components/BookList";
import catalogStyles from "@/components/Catalog.module.css";
import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

type HomePageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedParams = await searchParams;
  const keyword = (resolvedParams.q ?? "").trim();

  let serializedBooks: BookItem[] = [];
  let totalCount = 0;
  let availableCount = 0;
  let dbError = "";

  try {
    const [books, total, available] = await Promise.all([
      prisma.book.findMany({
        where: keyword
          ? {
              OR: [
                { title: { contains: keyword, mode: "insensitive" } },
                { author: { contains: keyword, mode: "insensitive" } },
                { category: { contains: keyword, mode: "insensitive" } },
              ],
            }
          : undefined,
        orderBy: { createdAt: "desc" },
      }),
      prisma.book.count(),
      prisma.book.count({ where: { available: true } }),
    ]);

    totalCount = total;
    availableCount = available;

    const dateFormatter = new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    serializedBooks = books.map((book) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      category: book.category,
      year: book.year,
      available: book.available,
      createdAt: dateFormatter.format(book.createdAt),
    }));
  } catch (err) {
    console.error("Failed to fetch books from Supabase:", err);
    dbError =
      "Belum dapat terhubung ke database Supabase. Pastikan file .env sudah berisi DATABASE_URL & DIRECT_URL yang valid dan jalankan npx prisma db push.";
  }

  const borrowedCount = Math.max(0, totalCount - availableCount);

  return (
    <div className={styles.pageShell}>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.brandGroup}>
            <div className={styles.brandMark} aria-hidden="true">
              PL
            </div>
            <div>
              <h1 className={styles.brandTitle}>PustakaLoka</h1>
              <p className={styles.brandSubtitle}>
                Katalog Buku Sederhana · CRUD Real-time dengan Server Actions
              </p>
            </div>
          </div>
          <span className={styles.stackBadge}>Next.js · Prisma · Supabase</span>
        </div>
      </header>

      <main className={styles.mainContainer}>
        <section className={styles.statsGrid} aria-label="Ringkasan Katalog">
          <div className={`${styles.statCard} ${styles.statCardAccent}`}>
            <span className={styles.statLabel}>Total Buku</span>
            <strong className={`${styles.statValue} ${styles.statValueGold}`}>
              {totalCount}
            </strong>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Tersedia</span>
            <strong className={`${styles.statValue} ${styles.statValuePurple}`}>
              {availableCount}
            </strong>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Dipinjam</span>
            <strong className={styles.statValue}>{borrowedCount}</strong>
          </div>
        </section>

        {dbError && (
          <div className={styles.dbErrorBanner} role="alert">
            <strong>Koneksi Database Diperlukan:</strong> {dbError}
          </div>
        )}

        <div className={styles.contentGrid}>
          <BookForm />

          <section
            className={catalogStyles.catalogColumn}
            aria-label="Pencarian dan Daftar Buku"
          >
            <div className={catalogStyles.searchCard}>
              <form method="GET" action="/" className={catalogStyles.searchForm}>
                <input
                  type="search"
                  name="q"
                  defaultValue={keyword}
                  placeholder="Cari judul, penulis, atau kategori buku..."
                  className={catalogStyles.input}
                  aria-label="Kata kunci pencarian buku"
                />
                <button type="submit" className={catalogStyles.btnGold}>
                  Cari
                </button>
                {keyword && (
                  <Link href="/" className={catalogStyles.btnSecondary}>
                    Reset
                  </Link>
                )}
              </form>

              <div className={catalogStyles.searchMeta}>
                <span>
                  {keyword ? (
                    <>
                      Menampilkan <strong>{serializedBooks.length}</strong> hasil
                      untuk &ldquo;{keyword}&rdquo;
                    </>
                  ) : (
                    <>
                      Menampilkan seluruh <strong>{serializedBooks.length}</strong>{" "}
                      koleksi buku
                    </>
                  )}
                </span>
                <span>Klik status Tersedia/Dipinjam untuk ubah cepat</span>
              </div>
            </div>

            <BookList books={serializedBooks} keyword={keyword} />
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>PustakaLoka</span> · Praktikum Pemrograman Web 2026 (243040095)
      </footer>
    </div>
  );
}
