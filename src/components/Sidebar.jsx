import React from 'react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-box">
          <span className="material-symbols-outlined" style={{fontSize: '32px', color: 'var(--primary)'}}>school</span>
        </div>
        <h2 className="sidebar-title">PENS EWS NODE 01</h2>
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>Station Active</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <a href="#" className="nav-item active">
          <span className="material-symbols-outlined">dashboard</span>
          Real-time Monitor
        </a>
        <a href="#" className="nav-item">
          <span className="material-symbols-outlined">analytics</span>
          Telemetry Data
        </a>
        <a href="#" className="nav-item">
          <span className="material-symbols-outlined">waves</span>
          Flood Prediction
        </a>
        <a href="#" className="nav-item">
          <span className="material-symbols-outlined">history</span>
          Historical Logs
        </a>
        <a href="#" className="nav-item">
          <span className="material-symbols-outlined">settings</span>
          System Config
        </a>
      </nav>

      <div className="sidebar-footer">
        <h3 className="footer-label">Status EWS</h3>
        <button className="telegram-btn">
          <span className="material-symbols-outlined">send</span>
          Telegram Status
        </button>
        <div className="footer-links">
          <a href="#"><span className="material-symbols-outlined">help_center</span> Support</a>
          <a href="#"><span className="material-symbols-outlined">logout</span> Logout</a>
        </div>
      </div>
    </aside>
  );
}
