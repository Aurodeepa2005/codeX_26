import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiDownload, FiX, FiInfo } from 'react-icons/fi';
import { recommend, getSampleQueries } from '../services/api';
import toast from 'react-hot-toast';
import './SearchTab.css';

const SearchTab = ({ openModal }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [hints, setHints] = useState([]);

  useEffect(() => {
    getSampleQueries().then(res => setHints(res.slice(0, 5))).catch(() => {
      setHints([
        { query: 'GI pipes for drinking water' },
        { query: 'HDPE pipes PN 6' },
        { query: 'structural steel IS 2062' }
      ]);
    });
  }, []);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const res = await recommend(query);
      setResults(res.results || []);
    } catch (err) {
      toast.error('Search failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleHintClick = (hint) => {
    setQuery(hint);
    setTimeout(() => handleSearch(), 0);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setSearched(false);
  };

  const exportCSV = () => {
    if (!results.length) return;
    const headers = ['IS Number', 'Title', 'Confidence'];
    const csv = [
      headers.join(','),
      ...results.map(r => `${r.is_number},"${r.title.replace(/"/g, '""')}",${r.confidence}%`)
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'standards.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div className="tab-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="hero-section hero-section-with-portrait">
        <div className="hero-content">
          <h2 className="hero-title">Find the Right <span className="gradient-text">Indian Standard</span></h2>
          <p className="hero-subtitle">Enter a procurement specification or describe your requirement. Our intelligent engine identifies the most applicable BIS standards.</p>

          <form className="search-container" onSubmit={handleSearch}>
            <div className="search-box">
              <FiSearch className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="e.g. GI pipes for drinking water supply, medium class..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && <button type="button" className="clear-input-btn" onClick={() => setQuery('')}><FiX /></button>}
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
            <div className="search-hints">
              <span className="hint-label">Try:</span>
              <div className="hint-chips">
                {hints.map((h, i) => (
                  <button key={i} type="button" className="hint-chip" onClick={() => handleHintClick(h.query)}>
                    {h.query.substring(0, 40)}{h.query.length > 40 ? '...' : ''}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
        <div className="hero-portrait">
          <div className="pm-img-wrapper">
            <img src="/pm-portrait.jpg" alt="Honorable PM Shri Narendra Modi" className="pm-img" />
            <div className="pm-caption">
              <span className="pm-title">Honorable PM</span>
              <span className="pm-name">Shri Narendra Modi</span>
            </div>
          </div>
          <div className="portrait-badge">Government of India Initiative</div>
        </div>
      </div>

      {loading && <div className="loader"><div className="spinner"></div><p>Analyzing specifications...</p></div>}

      {!loading && searched && (
        <div className="results-area">
          <div className="results-header">
            <h3 className="results-title">{results.length} Standards Found</h3>
            <div className="results-actions">
              <button className="action-btn" onClick={exportCSV}><FiDownload /> Export CSV</button>
              <button className="action-btn" onClick={clearSearch}><FiX /> Clear</button>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <div className="empty-state-text">No matching standards found.</div>
            </div>
          ) : (
            <div className="results-grid">
              {results.map((r, i) => (
                <motion.div 
                  key={r.is_number} 
                  className="result-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => openModal(r.is_number)}
                >
                  <div className="card-top">
                    <div className="card-top-left">
                      <div className="card-is-number">{r.is_number}</div>
                      <div className="card-title">{r.title}</div>
                    </div>
                    <div className="card-badges">
                      <span className={`badge badge-${r.status?.toLowerCase() || 'active'}`}>{r.status || 'Active'}</span>
                      {r.qco_mandatory && <span className="badge badge-qco">QCO</span>}
                    </div>
                  </div>
                  <div className="card-confidence">
                    <div className="confidence-bar-bg">
                      <div className={`confidence-bar-fill ${r.confidence >= 80 ? 'high' : r.confidence >= 55 ? 'medium' : 'low'}`} style={{ width: `${r.confidence}%` }}></div>
                    </div>
                    <div className="confidence-value">{r.confidence}%</div>
                  </div>
                  {r.scope_evidence && <div className="card-evidence">{r.scope_evidence}</div>}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default SearchTab;
