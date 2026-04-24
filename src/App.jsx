import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [data, setData] = useState({
    temperature: '--',
    humidity: '--',
    status: 'Memuat...',
    rain_intensity: '--',
    dew_point: '--'
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    let token = null;
    let pollInterval;

    const loginAndFetch = async () => {
      try {
        const url = import.meta.env.VITE_TB_URL;
        const username = import.meta.env.VITE_TB_USERNAME;
        const password = import.meta.env.VITE_TB_PASSWORD;
        const deviceId = import.meta.env.VITE_TB_DEVICE_ID;

        // 1. Login to get JWT
        if (!token) {
          const authRes = await fetch(`${url}/api/auth/login`, {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({ username, password })
          });
          
          if (!authRes.ok) throw new Error('Gagal login ke ThingsBoard. Cek kredensial di .env');
          const authData = await authRes.json();
          token = authData.token;
        }

        // 2. Fetch Latest Telemetry
        const telemetryRes = await fetch(
          `${url}/api/plugins/telemetry/DEVICE/${deviceId}/values/timeseries?keys=temperature,humidity,status,rain_intensity,dew_point`,
          {
            headers: { 
              'X-Authorization': `Bearer ${token}`,
              'Accept': 'application/json'
            }
          }
        );

        if (telemetryRes.status === 401) {
           token = null; // Token expired, reset and retry next tick
           return;
        }

        if (!telemetryRes.ok) throw new Error('Gagal mengambil data sensor dari ThingsBoard');
        const telemetryData = await telemetryRes.json();

        // 3. Update State
        // ThingsBoard returns data in format: { key: [{ts: 123, value: "..."}] }
        setData({
          temperature: telemetryData.temperature?.[0]?.value ? parseFloat(telemetryData.temperature[0].value).toFixed(1) : '--',
          humidity: telemetryData.humidity?.[0]?.value ? parseFloat(telemetryData.humidity[0].value).toFixed(1) : '--',
          status: telemetryData.status?.[0]?.value || 'Aman',
          rain_intensity: telemetryData.rain_intensity?.[0]?.value || '--',
          dew_point: telemetryData.dew_point?.[0]?.value ? parseFloat(telemetryData.dew_point[0].value).toFixed(1) : '--'
        });
        setError(null);

      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };

    // Initial fetch
    loginAndFetch();
    
    // Poll every 5 seconds
    pollInterval = setInterval(loginAndFetch, 5000);

    return () => clearInterval(pollInterval);
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Lingkungan</h1>
        <p>Pemantauan Cuaca & Potensi Banjir</p>
        {error && <div className="error-banner">{error}</div>}
      </header>

      <main className="dashboard-grid">
        <div className="card">
          <h2 className="card-title">Suhu Udara</h2>
          <div className="card-value">
            {data.temperature} <span className="card-unit">°C</span>
          </div>
          <div className="card-subtitle">Titik Embun (Dew Point): {data.dew_point} °C</div>
        </div>

        <div className="card">
          <h2 className="card-title">Kelembapan Udara</h2>
          <div className="card-value">
            {data.humidity} <span className="card-unit">%</span>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Sensor Hujan</h2>
          <div className="card-value" style={{ 
              color: data.status.toLowerCase().includes('hujan') ? 'var(--accent-red)' : 'var(--accent-green)', 
              fontSize: '40px' 
            }}>
            {data.status}
          </div>
          <div className="card-subtitle">Intensitas: {data.rain_intensity}</div>
        </div>
      </main>
    </div>
  );
}

export default App;
