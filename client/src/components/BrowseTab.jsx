import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGrid, FiSearch } from 'react-icons/fi';
import { getStandards, getCategories } from '../services/api';
import './BrowseTab.css';

const BrowseTab = ({ openModal }) => {
  const [standards, setStandards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    const fetchStandards = async () => {
      try {
        const res = await getStandards({ search: search || undefined, category: category !== 'all' ? category : undefined });
        setStandards(res);
      } catch (err) {
        console.error(err);
      }
    };
    const timer = setTimeout(fetchStandards, 300);
    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <motion.div className="tab-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="section-header">
        <h2 className="section-title"><FiGrid /> Browse Standards</h2>
        <p className="section-desc">Explore all indexed Indian Standards.</p>
      </div>

      <div className="browse-controls">
        <div className="browse-search">
          <FiSearch />
          <input 
            type="text" 
            placeholder="Filter by IS number, title..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
          />
          <span className="browse-count">{standards.length} items</span>
        </div>
        <div className="category-pills">
          <button className={`cat-pill ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>All</button>
          {categories.map(c => (
            <button 
              key={c.name} 
              className={`cat-pill ${category === c.name ? 'active' : ''}`} 
              onClick={() => setCategory(c.name)}
            >
              {c.name.charAt(0).toUpperCase() + c.name.slice(1)} ({c.count})
            </button>
          ))}
        </div>
      </div>

      <div className="browse-grid">
        {standards.map((s, i) => (
          <motion.div 
            className="browse-card" 
            key={s.is_number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.02, 0.5) }}
            onClick={() => openModal(s.is_number)}
          >
            <div className="browse-card-is">{s.is_number}</div>
            <div className="browse-card-title">{s.title}</div>
            <div className="browse-card-meta">
              <span className={`badge badge-${s.status?.toLowerCase() || 'active'}`}>{s.status || 'Active'}</span>
              {s.qco_mandatory && <span className="badge badge-qco">QCO</span>}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default BrowseTab;
