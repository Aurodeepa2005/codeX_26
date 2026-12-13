import { FiSearch, FiFileText, FiGrid, FiPieChart, FiCheckCircle } from 'react-icons/fi';
import './Header.css';

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="logo-group" onClick={() => setActiveTab('search')} role="button" tabIndex={0}>
          <div className="logo-icon-crest">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="crest-svg">
              <circle cx="24" cy="24" r="22" stroke="url(#goldRim)" strokeWidth="1.5" strokeDasharray="2 1.5" opacity="0.85" />
              <circle cx="24" cy="24" r="19.5" fill="url(#navyCore)" stroke="url(#goldRim)" strokeWidth="1.2" />
              <path d="M24 10 C28 10, 31 18, 24 24 C17 18, 20 10, 24 10 Z" fill="url(#saffronGrad)" />
              <path d="M24 24 C32 18, 38 18, 33 26 C28 32, 24 24, 24 24 Z" fill="url(#lotusPink)" />
              <path d="M24 24 C16 18, 10 18, 15 26 C20 32, 24 24, 24 24 Z" fill="url(#lotusPink)" />
              <path d="M24 24 C30 26, 34 32, 27 34 C24 35, 24 24, 24 24 Z" fill="url(#greenGrad)" />
              <path d="M24 24 C18 26, 14 32, 21 34 C24 35, 24 24, 24 24 Z" fill="url(#greenGrad)" />
              <path d="M24 24 L24 36" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
              <circle cx="24" cy="24" r="2" fill="#D4AF37" />
              <path d="M18 36 Q24 39 30 36" stroke="url(#greenGrad)" strokeWidth="2.5" strokeLinecap="round" />
              <defs>
                <linearGradient id="goldRim" x1="0" y1="0" x2="48" y2="48">
                  <stop offset="0%" stopColor="#F5D061" />
                  <stop offset="50%" stopColor="#C59B27" />
                  <stop offset="100%" stopColor="#8A6B1A" />
                </linearGradient>
                <linearGradient id="navyCore" x1="0" y1="0" x2="48" y2="48">
                  <stop offset="0%" stopColor="#1E2A38" />
                  <stop offset="100%" stopColor="#0F1722" />
                </linearGradient>
                <linearGradient id="saffronGrad" x1="17" y1="10" x2="31" y2="24">
                  <stop offset="0%" stopColor="#FF9933" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
                <linearGradient id="lotusPink" x1="10" y1="18" x2="38" y2="32">
                  <stop offset="0%" stopColor="#FCA5A5" />
                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
                <linearGradient id="greenGrad" x1="14" y1="24" x2="34" y2="36">
                  <stop offset="0%" stopColor="#48A868" />
                  <stop offset="100%" stopColor="#138808" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="brand-text-wrap">
            <div className="brand-title-row">
              <h1 className="gov-logo-title">
                NAMO<span className="gov-title-accent">MANAK</span>
              </h1>
              <span className="hindi-badge">नमो मानक</span>
            </div>
            <p className="gov-logo-sub">
              National Modernization of Standards • BIS Aligned
            </p>
          </div>
        </div>

        <nav className="header-nav">
          <button className={`nav-btn ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')}>
            <FiSearch /> <span>Search Standards</span>
          </button>
          <button className={`nav-btn ${activeTab === 'tender' ? 'active' : ''}`} onClick={() => setActiveTab('tender')}>
            <FiFileText /> <span>Tender Analyzer</span>
          </button>
          <button className={`nav-btn ${activeTab === 'browse' ? 'active' : ''}`} onClick={() => setActiveTab('browse')}>
            <FiGrid /> <span>Browse Directorates</span>
          </button>
          <button className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <FiPieChart /> <span>Metrics</span>
          </button>
        </nav>

        <div className="header-badge-status">
          <span className="status-dot"></span>
          <span className="status-label">Official Data Sync Active</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
