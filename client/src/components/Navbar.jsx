export default function Navbar({ activeTab, onTabChange }) {
  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar__brand">
        <span className="navbar__icon">📚</span>
        <span className="navbar__logo">ReadHub</span>
      </div>
      <div className="navbar__tabs">
        <button
          id="tab-dashboard"
          className={`navbar__tab ${activeTab === 'dashboard' ? 'navbar__tab--active' : ''}`}
          onClick={() => onTabChange('dashboard')}
        >
          Dashboard
        </button>
        <button
          id="tab-library"
          className={`navbar__tab ${activeTab === 'library' ? 'navbar__tab--active' : ''}`}
          onClick={() => onTabChange('library')}
        >
          Library
        </button>
      </div>
    </nav>
  );
}
