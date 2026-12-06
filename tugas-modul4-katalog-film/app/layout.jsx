import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata = {
  title: "CineVault — Katalog Film & Eksplorasi Sinema",
  description:
    "Aplikasi katalog film Next.js 16 menggunakan Route Handlers CRUD dan konsumsi API publik Studio Ghibli. Tugas Terstruktur Modul 4 - Rafli Tya Rahman (243040095).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main className="main-container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
