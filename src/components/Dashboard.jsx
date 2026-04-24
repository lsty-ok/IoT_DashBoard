import React from 'react';

export default function Dashboard({ data }) {
  const isRaining = data.status.toLowerCase().includes('hujan');
  
  return (
    <div className="dashboard-content">
      {/* ROW 1 */}
      <div className="card-grid-3">
        {/* Temp Card */}
        <div className="card">
          <div className="card-header">
            <h3><span className="material-symbols-outlined icon-primary">device_thermostat</span> Temperature</h3>
            <span className="material-symbols-outlined icon-danger">trending_up</span>
          </div>
          <div className="card-body-center">
            <div className="gauge gauge-danger">
              <span className="gauge-value">{data.temperature}</span>
              <span className="gauge-unit">°C</span>
            </div>
            <div className="badge-row">
              <span className="badge badge-danger">HIGH</span>
              <span className="badge-label">Threshold: 30°C</span>
            </div>
          </div>
        </div>

        {/* Humidity Card */}
        <div className="card">
          <div className="card-header">
            <h3><span className="material-symbols-outlined icon-primary">humidity_percentage</span> Humidity</h3>
            <span className="material-symbols-outlined icon-primary">trending_flat</span>
          </div>
          <div className="card-body-center">
            <div className="gauge gauge-primary">
              <span className="gauge-value">{data.humidity}</span>
              <span className="gauge-unit">%</span>
            </div>
            <div className="badge-row">
              <span className="badge badge-primary">NORMAL</span>
            </div>
          </div>
        </div>

        {/* Rain Card */}
        <div className="card">
          <div className="card-header">
            <h3><span className="material-symbols-outlined icon-primary">rainy</span> Rainfall</h3>
          </div>
          <div className="card-body-center rain-body">
            <div className="rain-text">
              <span className="rain-label">Intensitas:</span>
              <span className="rain-value" style={{color: isRaining ? 'var(--danger)' : 'var(--warning)'}}>
                {data.status === 'Aman' ? 'Cerah' : data.rain_intensity}
              </span>
            </div>
            <div className="rain-bar-container">
               <div className="rain-bar">
                 <div className="rain-fill" style={{
                    width: data.status === 'Aman' ? '0%' : (data.rain_intensity.toLowerCase().includes('lebat') ? '80%' : '50%'),
                    backgroundColor: isRaining ? 'var(--danger)' : 'var(--warning)'
                 }}></div>
               </div>
               <div className="rain-markers">
                 <span>Cerah</span>
                 <span>Gerimis</span>
                 <span>Sedang</span>
                 <span>Lebat</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="card-grid-3">
        {/* Dew Point */}
        <div className="card">
          <div className="card-header">
            <h3><span className="material-symbols-outlined icon-muted">lens_blur</span> Dew Point</h3>
          </div>
          <div className="card-body-left">
            <div className="big-value">
              {data.dew_point} <span className="big-unit">°C</span>
            </div>
            <div className="info-box">
              <span className="info-label">Potensi Hujan Badai:</span>
              <span className="info-val">Menengah</span>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="card p-0">
          <div className="card-header-bg">
            <h3><span className="material-symbols-outlined icon-danger">warning</span> System Alerts</h3>
            <button className="btn-link">View All</button>
          </div>
          <div className="list-group">
             <div className="list-item">
               <span className="material-symbols-outlined icon-danger">flood</span>
               <div className="list-text">
                 <h4>Hujan Lebat Terdeteksi</h4>
                 <p>Just now</p>
               </div>
             </div>
             <div className="list-item">
               <span className="material-symbols-outlined icon-warning">thermostat</span>
               <div className="list-text">
                 <h4>Suhu Melebihi Ambang</h4>
                 <p>10 mins ago</p>
               </div>
             </div>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="card">
          <div className="card-header">
            <h3><span className="material-symbols-outlined icon-primary">air</span> Wind Speed</h3>
          </div>
          <div className="card-body-center">
            <div className="gauge gauge-simple">
              <span className="gauge-value">4.2</span>
            </div>
            <span className="gauge-unit-bottom">m/s</span>
          </div>
        </div>
      </div>

      {/* ROW 3: Chart Dummy */}
      <div className="card">
         <div className="card-header border-bottom pb-md">
            <h3><span className="material-symbols-outlined icon-primary">monitoring</span> 24h Telemetry Trends</h3>
            <div className="legend">
              <span><i className="dot dot-danger"></i> Temp</span>
              <span><i className="dot dot-primary"></i> Humidity</span>
              <span><i className="dot dot-warning"></i> Rain</span>
            </div>
          </div>
          <div className="chart-placeholder">
             <svg className="chart-svg" preserveAspectRatio="none">
                <path d="M0,200 L100,180 L200,150 L300,170 L400,120 L500,90 L600,100 L700,60 L800,80 L900,40 L1000,50" fill="none" stroke="var(--danger)" strokeWidth="2"></path>
                <path d="M0,100 L100,120 L200,100 L300,90 L400,110 L500,130 L600,120 L700,140 L800,130 L900,150 L1000,160" fill="none" stroke="var(--primary)" strokeDasharray="4 2" strokeWidth="2"></path>
             </svg>
             <div className="x-axis">
               <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span>
             </div>
          </div>
      </div>
    </div>
  );
}
