import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "KasKu — Catatan Keuangan Sederhana",
  description:
    "Aplikasi catatan keuangan pribadi sederhana dengan Next.js dalam tema Dusty Purple, Charcoal, dan Gold.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main className="main-content">
          <div className="app-container">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
