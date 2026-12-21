export default function Navbar() {
  return (
    <header className="navbar">
      <div className="app-container navbar-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            KK
          </div>
          <div>
            <div className="brand-title">KasKu</div>
            <div className="brand-subtitle">Ringkasan Saldo &amp; Filter Transaksi</div>
          </div>
        </div>
        <div className="nav-actions">
          <span className="pill-badge">v1.2 &bull; Ringkasan Aktif</span>
        </div>
      </div>
    </header>
  );
}
