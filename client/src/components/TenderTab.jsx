import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiRefreshCw } from 'react-icons/fi';
import { analyzeTender, getSampleTender } from '../services/api';
import toast from 'react-hot-toast';
import './TenderTab.css';

const TenderTab = ({ openModal }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await analyzeTender(text);
      setResults(res);
      toast.success('Tender analysis complete!');
    } catch (err) {
      toast.error('Analysis failed.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSample = async () => {
    try {
      const res = await getSampleTender();
      setText(res.text);
    } catch (err) {
      toast.error('Failed to load sample');
    }
  };

  return (
    <motion.div className="tab-content tender-tab" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="section-header">
        <h2 className="section-title"><FiFileText /> Tender Document Analysis</h2>
        <p className="section-desc">Paste your complete tender specification or BoQ. We extract items and match standards.</p>
      </div>

      <div className="tender-input-area">
        <div className="textarea-header">
          <label>Tender Text / BoQ</label>
          <div className="textarea-actions">
            <button className="text-btn" onClick={() => setText('')}>Clear</button>
            <button className="text-btn text-btn-green" onClick={loadSample}>Load Sample</button>
          </div>
        </div>
        <textarea
          className="tender-textarea"
          rows="12"
          placeholder="Paste tender specification text here..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="tender-btn-row">
          <span className="char-count">{text.length} characters</span>
          <button className="primary-btn" onClick={handleAnalyze} disabled={loading || !text.trim()}>
            {loading ? <FiRefreshCw className="spin" /> : <FiFileText />} Analyze Tender
          </button>
        </div>
      </div>

      {results && (
        <div className="tender-results">
          <div className="tender-summary">
            <div className="tender-stat">
              <div className="tender-stat-val">{results.total_items}</div>
              <div className="tender-stat-label">Items Extracted</div>
            </div>
            <div className="tender-stat">
              <div className="tender-stat-val">{results.matched_items}</div>
              <div className="tender-stat-label">Items Matched</div>
            </div>
            <div className="tender-stat">
              <div className="tender-stat-val">{results.unique_standards}</div>
              <div className="tender-stat-label">Unique Standards</div>
            </div>
          </div>

          <div className="tender-items">
            {results.items.length === 0 ? (
               <div className="empty-state">No items matched. Try more text.</div>
            ) : (
              results.items.map((item, i) => (
                <div className="tender-item" key={i}>
                  <div className="tender-item-header">
                    <div className="tender-item-text">{item.procurement_item}</div>
                    <div className="tender-item-count">{item.recommendations.length} matches</div>
                  </div>
                  <div className="tender-item-body">
                    {item.recommendations.map(r => (
                      <div className="mini-card" key={r.is_number} onClick={() => openModal(r.is_number)}>
                        <div className="mini-is">{r.is_number}</div>
                        <div className="mini-title">{r.title}</div>
                        <div className="mini-conf">{r.confidence}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default TenderTab;
