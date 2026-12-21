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
            <div className="brand-subtitle">Catatan Keuangan Sederhana</div>
          </div>
        </div>
        <div className="nav-actions">
          <span className="pill-badge">Dusty Purple &bull; Charcoal &bull; Gold</span>
        </div>
      </div>
    </header>
  );
}
