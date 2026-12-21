import FinanceDashboard from "@/components/FinanceDashboard";

export default function HomePage() {
  return (
    <section>
      <div className="hero-header">
        <span className="hero-eyebrow">Catatan Keuangan Pribadi</span>
        <h1 className="hero-title">
          Kelola <span>Keuangan Pribadi</span> Lebih Rapi
        </h1>
        <p className="hero-desc">
          Catat pemasukan dan pengeluaran harian secara ringkas, pantau saldo bersih, dan simpan
          data otomatis di peramban Anda.
        </p>
      </div>
      <FinanceDashboard />
    </section>
  );
}
