import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiExternalLink } from 'react-icons/fi';
import { getStandard } from '../services/api';
import './StandardModal.css';

const StandardModal = ({ isNumber, onClose, openModal }) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getStandard(isNumber).then(setData).catch(console.error);
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isNumber]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div 
        className="modal" 
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
      >
        <button className="modal-close" onClick={onClose}><FiX /></button>
        
        {data ? (
          <div className="modal-body">
            <div className="modal-is-number">{data.is_number}</div>
            <div className="modal-title">{data.title}</div>
            <div className="modal-badges">
              <span className={`badge badge-${data.status?.toLowerCase() || 'active'}`}>{data.status || 'Active'}</span>
              {data.qco_mandatory && <span className="badge badge-qco">⚠ QCO Mandatory</span>}
              {data.category && <span className="badge" style={{background: 'rgba(99,102,241,0.1)', color: 'var(--accent-indigo)'}}>{data.category}</span>}
            </div>

            <div className="modal-meta-grid">
              <div className="modal-meta-item">
                <div className="modal-meta-label">Year</div>
                <div className="modal-meta-value">{data.year || 'N/A'}</div>
              </div>
              <div className="modal-meta-item">
                <div className="modal-meta-label">Technical Committee</div>
                <div className="modal-meta-value">{data.technical_committee || 'N/A'}</div>
              </div>
            </div>

            {data.scope && (
              <div className="modal-section">
                <div className="modal-section-title">Scope</div>
                <div className="modal-section-content">{data.scope}</div>
              </div>
            )}

            {data.qco_mandatory && (
              <div className="modal-section">
                <div className="modal-section-title">Quality Control Order</div>
                <div className="modal-section-content" style={{color: 'var(--accent-saffron)'}}>
                  ⚠ Mandatory under {data.qco_order}. Products must comply before sale in India.
                </div>
              </div>
            )}

            {data.related_standards?.length > 0 && (
              <div className="modal-related">
                <div className="modal-section-title">Related Standards</div>
                {data.related_standards.map(r => (
                  <div className="modal-related-item" key={r.is_number} onClick={() => { onClose(); setTimeout(() => openModal(r.is_number), 300); }}>
                    <span className="modal-related-is">{r.is_number}</span>
                    <span className="modal-related-title">{r.title}</span>
                  </div>
                ))}
              </div>
            )}

            {data.source_url && (
              <a href={data.source_url} target="_blank" rel="noopener noreferrer" className="modal-link">
                View on BIS Portal <FiExternalLink />
              </a>
            )}
          </div>
        ) : (
          <div className="loader"><div className="spinner"></div><p>Loading {isNumber}...</p></div>
        )}
      </motion.div>
    </div>
  );
};

export default StandardModal;
