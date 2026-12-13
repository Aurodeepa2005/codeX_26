import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPieChart, FiBarChart2, FiActivity, FiServer } from 'react-icons/fi';
import { getStats } from '../services/api';
import './DashboardTab.css';

const DashboardTab = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then(setStats).catch(console.error);
  }, []);

  if (!stats) return <div className="loader"><div className="spinner"></div></div>;

  const maxCat = Math.max(...stats.categories.map(c => c.count), 1);
  const maxStatus = Math.max(...Object.values(stats.status_distribution), 1);

  return (
    <motion.div className="tab-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="section-header">
        <h2 className="section-title"><FiPieChart /> Database Dashboard</h2>
        <p className="section-desc">Overview of the standards database, coverage metrics, and system status.</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-val">{stats.total_standards}</div>
          <div className="stat-label">Total Standards</div>
        </div>
        <div className="stat-card">
          <div className="stat-val text-green">{stats.active_count}</div>
          <div className="stat-label">Active Standards</div>
        </div>
        <div className="stat-card">
          <div className="stat-val text-saffron">{stats.qco_count}</div>
          <div className="stat-label">QCO Mandatory</div>
        </div>
        <div className="stat-card">
          <div className="stat-val text-blue">{stats.categories.length}</div>
          <div className="stat-label">Categories</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dash-card">
          <h3 className="dash-card-title"><FiBarChart2 /> Category Distribution</h3>
          <div className="dash-card-body">
            {stats.categories.map((c, i) => (
              <div className="dash-bar-row" key={c.name}>
                <span className="dash-bar-label">{c.name.charAt(0).toUpperCase() + c.name.slice(1)}</span>
                <div className="dash-bar-bg">
                  <div className="dash-bar-fill" style={{ width: `${(c.count / maxCat) * 100}%`, background: `hsl(${200 + i * 40}, 80%, 60%)` }}></div>
                </div>
                <span className="dash-bar-count">{c.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card">
          <h3 className="dash-card-title"><FiActivity /> Status Distribution</h3>
          <div className="dash-card-body">
            {Object.entries(stats.status_distribution).map(([status, count]) => (
              <div className="dash-bar-row" key={status}>
                <span className="dash-bar-label">{status}</span>
                <div className="dash-bar-bg">
                  <div className="dash-bar-fill" style={{ width: `${(count / maxStatus) * 100}%`, background: status === 'Active' ? 'var(--status-active)' : 'var(--status-revised)' }}></div>
                </div>
                <span className="dash-bar-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card">
          <h3 className="dash-card-title"><FiServer /> System Information</h3>
          <div className="dash-card-body">
            <div className="system-row"><span>Engine</span><span className="mono">TF-IDF + Keyword Hybrid</span></div>
            <div className="system-row"><span>API</span><span className="mono">FastAPI v1.0</span></div>
            <div className="system-row"><span>Frontend</span><span className="mono">React + Vite + Framer</span></div>
            <div className="system-row"><span>Status</span><span className="mono text-green">Online</span></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardTab;
