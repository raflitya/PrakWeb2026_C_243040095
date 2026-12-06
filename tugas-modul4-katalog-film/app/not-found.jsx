import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        backgroundColor: "var(--surface-charcoal)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "40px 24px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <span
        style={{
          padding: "4px 12px",
          borderRadius: "999px",
          backgroundColor: "var(--gold-soft)",
          color: "var(--gold)",
          fontSize: "0.8rem",
          fontWeight: 700,
        }}
      >
        Error 404
      </span>
      <h1 style={{ fontSize: "1.6rem", fontWeight: 800 }}>
        Halaman Tidak Ditemukan
      </h1>
      <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
        Halaman yang Anda tuju tidak tersedia di katalog CineVault.
      </p>
      <Link
        href="/"
        style={{
          marginTop: "8px",
          padding: "10px 18px",
          borderRadius: "var(--radius-md)",
          backgroundColor: "var(--gold)",
          color: "#18181d",
          fontWeight: 700,
          fontSize: "0.88rem",
        }}
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
