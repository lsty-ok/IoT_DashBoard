import React from 'react';

export default function TopNav() {
  return (
    <header className="topnav">
      <div className="topnav-left">
        <h1 className="topnav-title">DASHBOARD PEMANTAUAN CUACA & EWS PREDIKSI BANJIR - NODE 01</h1>
      </div>
      <div className="topnav-right">
        <button className="icon-btn"><span className="material-symbols-outlined">schedule</span></button>
        <button className="icon-btn"><span className="material-symbols-outlined">notifications_active</span></button>
        <div className="user-profile">
          <span className="user-name">Satrio Faiz Alfarizi</span>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Satrio" alt="User" className="user-avatar" />
        </div>
      </div>
    </header>
  );
}
