import { useState, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import SearchTab from './components/SearchTab';
import TenderTab from './components/TenderTab';
import BrowseTab from './components/BrowseTab';
import DashboardTab from './components/DashboardTab';
import StandardModal from './components/StandardModal';
import InfoModal from './components/InfoModal';
import { FiExternalLink, FiShield, FiPhone, FiInfo, FiBookOpen } from 'react-icons/fi';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('search');
  const [modalStandard, setModalStandard] = useState(null);
  const [infoModalType, setInfoModalType] = useState(null); // 'about' | 'docs' | 'contact' | 'privacy'

  const openModal = useCallback((isNumber) => setModalStandard(isNumber), []);
  const closeModal = useCallback(() => setModalStandard(null), []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openInfoModal = (type) => {
    setInfoModalType(type);
  };

  const closeInfoModal = () => {
    setInfoModalType(null);
  };

  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#FFFFFF',
            color: '#2C352D',
            border: '1px solid rgba(91, 122, 86, 0.15)',
            boxShadow: '0 4px 12px rgba(44, 53, 45, 0.08)',
            fontSize: '0.9rem',
            fontWeight: '500'
          },
        }}
      />

      {/* Tricolor National Accent Bar */}
      <div className="tricolor-bar"><div /><div /><div /></div>

      <Header activeTab={activeTab} setActiveTab={handleTabChange} />

      <main className="app-main">
        <AnimatePresence mode="wait">
          {activeTab === 'search' && <SearchTab key="search" openModal={openModal} />}
          {activeTab === 'tender' && <TenderTab key="tender" openModal={openModal} />}
          {activeTab === 'browse' && <BrowseTab key="browse" openModal={openModal} />}
          {activeTab === 'dashboard' && <DashboardTab key="dashboard" />}
        </AnimatePresence>
      </main>

      {/* Standard Details Modal */}
      <AnimatePresence>
        {modalStandard && (
          <StandardModal isNumber={modalStandard} onClose={closeModal} openModal={openModal} />
        )}
      </AnimatePresence>

      {/* Info / Footer Modals (About, Docs, Contact, Privacy) */}
      <AnimatePresence>
        {infoModalType && (
          <InfoModal type={infoModalType} onClose={closeInfoModal} />
        )}
      </AnimatePresence>

      {/* Government-Grade Comprehensive Footer */}
      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-brand-section">
            <div className="footer-logo-row">
              <span className="footer-logo">NAMO<span className="footer-logo-accent">MANAK</span></span>
              <span className="footer-hindi-tag">नमो मानक</span>
            </div>
            <p className="footer-desc">
              National Standards & Conformance Gateway. Facilitating frictionless discovery of Indian Standards (IS), mandatory Quality Control Orders (QCO), and procurement tender compliance across 15 engineering divisions.
            </p>
            <div className="footer-stat-badge">
              <span className="pulse-dot-sm"></span> 22,000+ Active IS Codifications Indexed
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-column">
              <h4>Platform Services</h4>
              <button type="button" className="footer-link-btn" onClick={() => handleTabChange('search')}>Search Standards</button>
              <button type="button" className="footer-link-btn" onClick={() => handleTabChange('tender')}>Tender RFP Matcher</button>
              <button type="button" className="footer-link-btn" onClick={() => handleTabChange('browse')}>Browse Directorates</button>
              <button type="button" className="footer-link-btn" onClick={() => handleTabChange('dashboard')}>Analytics & Coverage</button>
            </div>

            <div className="footer-column">
              <h4>Official Portals</h4>
              <a href="https://www.services.bis.gov.in" target="_blank" rel="noreferrer" className="footer-link-ext">
                Bureau of Indian Standards <FiExternalLink className="ext-icon" />
              </a>
              <a href="https://www.manakonline.in" target="_blank" rel="noreferrer" className="footer-link-ext">
                e-MANAK Online <FiExternalLink className="ext-icon" />
              </a>
              <a href="https://gem.gov.in" target="_blank" rel="noreferrer" className="footer-link-ext">
                GeM Procurement <FiExternalLink className="ext-icon" />
              </a>
              <a href="http://localhost:8000/docs" target="_blank" rel="noreferrer" className="footer-link-ext">
                API OpenAPI Docs <FiExternalLink className="ext-icon" />
              </a>
            </div>

            <div className="footer-column">
              <h4>Institutional Info</h4>
              <button type="button" className="footer-link-btn" onClick={() => openInfoModal('about')}>
                About NamoManak
              </button>
              <button type="button" className="footer-link-btn" onClick={() => openInfoModal('docs')}>
                Standards Guide
              </button>
              <button type="button" className="footer-link-btn" onClick={() => openInfoModal('contact')}>
                Helpdesk & Helpline
              </button>
              <button type="button" className="footer-link-btn" onClick={() => openInfoModal('privacy')}>
                Privacy & Data Policy
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-disclaimer">
              Designed for Public Procurement Compliance & Standards Standardization. Aligned with Bureau of Indian Standards (BIS) directives.
            </div>
            <div className="footer-copy">
              &copy; {new Date().getFullYear()} <strong>NAMOMANAK (नमो मानक)</strong>. All Rights Reserved. Govt. of India Public Digital Utility.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
