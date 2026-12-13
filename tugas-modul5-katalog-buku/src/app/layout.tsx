import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PustakaLoka — Katalog Buku Sederhana",
  description:
    "Aplikasi katalog buku sederhana menggunakan Next.js Server Actions, Prisma ORM, dan Supabase PostgreSQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
