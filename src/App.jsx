import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './components/Dashboard';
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
           token = null; 
           return;
        }

        if (!telemetryRes.ok) throw new Error('Gagal mengambil data sensor');
        const telemetryData = await telemetryRes.json();

        // 3. Update State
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

    loginAndFetch();
    pollInterval = setInterval(loginAndFetch, 5000);

    return () => clearInterval(pollInterval);
  }, []);

  return (
    <div className="app-layout">
      <TopNav />
      <Sidebar />
      <main className="main-area">
        <div className="main-content">
          {error && <div className="global-error">{error}</div>}
          <Dashboard data={data} />
        </div>
      </main>
    </div>
  );
}

export default App;
