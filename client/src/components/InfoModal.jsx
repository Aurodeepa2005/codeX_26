import { motion } from 'framer-motion';
import { FiX, FiInfo, FiBookOpen, FiPhone, FiShield, FiExternalLink, FiCheckCircle } from 'react-icons/fi';
import './InfoModal.css';

const InfoModal = ({ type, onClose }) => {
  if (!type) return null;

  const contentMap = {
    about: {
      icon: <FiInfo />,
      title: 'About NamoManak (नमो मानक)',
      badge: 'National Gateway',
      body: (
        <div className="info-modal-content">
          <p className="lead-text">
            <strong>NamoManak</strong> is an intelligent digital bridge connecting the Bureau of Indian Standards (BIS) repository with industrial manufacturers, public procurement agencies, and technical investigators across the nation.
          </p>
          <div className="info-grid">
            <div className="info-card">
              <div className="info-card-header">
                <FiCheckCircle className="accent-icon" />
                <h4>22,000+ Standards</h4>
              </div>
              <p>Structured indexing across 15 engineering divisions including Civil, Mechanical, Electrotechnical, and Food.</p>
            </div>
            <div className="info-card">
              <div className="info-card-header">
                <FiCheckCircle className="accent-icon" />
                <h4>Automated Procurement Matching</h4>
              </div>
              <p>Instant mapping of raw tender requirements and RFP specifications to official IS codes with compliance scoring.</p>
            </div>
            <div className="info-card">
              <div className="info-card-header">
                <FiCheckCircle className="accent-icon" />
                <h4>QCO Compliance Enforcement</h4>
              </div>
              <p>Real-time detection of Quality Control Orders to prevent costly bidding disqualifications and legal violations.</p>
            </div>
            <div className="info-card">
              <div className="info-card-header">
                <FiCheckCircle className="accent-icon" />
                <h4>Global Harmonization</h4>
              </div>
              <p>Seamless cross-referencing between domestic Indian Standards and ISO / IEC international equivalents.</p>
            </div>
          </div>
          <div className="info-note">
            Aligned with the Bureau of Indian Standards Act, 2016 and supporting the Make in India quality revolution.
          </div>
        </div>
      )
    },
    docs: {
      icon: <FiBookOpen />,
      title: 'Standards & Conformance Guide',
      badge: 'Documentation',
      body: (
        <div className="info-modal-content">
          <h4>1. Understanding Indian Standard (IS) Codification</h4>
          <p>
            Indian Standards are designated with the prefix <code>IS</code> followed by a serial identifier and year of reaffirmation (e.g. <code>IS 1786 : 2008</code> for High Strength Deformed Steel Bars).
          </p>

          <h4>2. Quality Control Orders (QCO)</h4>
          <p>
            A QCO is a statutory notification issued by Central Ministries mandating that products specified under particular IS codes cannot be manufactured, imported, distributed, or sold without the official BIS Standard Mark.
          </p>

          <h4>3. How the Tender Matcher Works</h4>
          <p>
            Our engine breaks down pasted clauses or tender RFP files into atomic technical requirements (strength, grade, testing criteria, dimensions). Each requirement is cross-referenced against vector embeddings and lexical indices of published Indian Standards.
          </p>

          <h4>4. Verification & Audit</h4>
          <p>
            Every matched standard includes direct access to the official BIS portal record for gazette verification and testing laboratory directories.
          </p>
        </div>
      )
    },
    contact: {
      icon: <FiPhone />,
      title: 'Helpdesk & Support',
      badge: 'Toll-Free & Inquiries',
      body: (
        <div className="info-modal-content">
          <div className="contact-box">
            <div className="contact-row">
              <span className="contact-label">National Standards Toll-Free:</span>
              <span className="contact-val">1800-11-2026 (9:30 AM – 6:00 PM IST)</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Technical Email:</span>
              <span className="contact-val">helpdesk@namomanak.gov.in</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Headquarters:</span>
              <span className="contact-val">Manak Bhavan, 9 Bahadur Shah Zafar Marg, New Delhi 110002</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Grievances & QCO Portal:</span>
              <span className="contact-val">Directorate of Standards Promotion & Conformity</span>
            </div>
          </div>
          <div className="info-note">
            For urgent procurement verification or standard harmonization assistance, reach out to your respective Regional BIS Directorate.
          </div>
        </div>
      )
    },
    privacy: {
      icon: <FiShield />,
      title: 'Compliance, Privacy & Terms',
      badge: 'Legal & Policy',
      body: (
        <div className="info-modal-content">
          <h4>Data Privacy & Confidentiality</h4>
          <p>
            Documents submitted to the Tender Analysis Engine (PDF/DOCX/Text) are analyzed in transient volatile memory. No proprietary tender specifications or sensitive commercial bids are stored or transmitted to external parties.
          </p>
          <h4>Open Government Data Alignment</h4>
          <p>
            Standards metadata and committee classifications are indexed from publicly notified records under Open Government Data principles to promote ease of doing business and manufacturing transparency.
          </p>
          <h4>Official Statutory Disclaimer</h4>
          <p>
            While NamoManak strives for 100% precision in automated mapping, all public procurement bids and statutory filings should verify final test requirements directly via the official Bureau of Indian Standards gazette notices.
          </p>
        </div>
      )
    }
  };

  const item = contentMap[type] || contentMap.about;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div 
        className="modal info-modal"
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close modal"><FiX /></button>
        
        <div className="info-modal-header">
          <div className="info-header-icon-wrap">{item.icon}</div>
          <div>
            <div className="info-badge">{item.badge}</div>
            <h3 className="info-modal-title">{item.title}</h3>
          </div>
        </div>

        <div className="info-modal-body">
          {item.body}
        </div>

        <div className="info-modal-footer">
          <button className="info-close-btn" onClick={onClose}>Close Window</button>
        </div>
      </motion.div>
    </div>
  );
};

export default InfoModal;
