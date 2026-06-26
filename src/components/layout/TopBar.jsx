import React, { useState, useEffect } from 'react';
import { useCar } from '../../contexts/CarContext';
import { useTheme } from '../../contexts/ThemeContext';
import { FaBluetooth, FaWifi, FaClock, FaSun, FaMoon } from 'react-icons/fa';
import './TopBar.css';

function TopBar() {
  const { speed, battery } = useCar();
  const { currentTheme, brightness, setBrightness } = useTheme();

  const getTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  const [time, setTime] = useState(getTime());

  useEffect(() => {
    const timer = setInterval(() => setTime(getTime()), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-time">{time}</span>
      </div>
      <div className="topbar-center">
        <div className="topbar-status">
          <span className="status-item">
            <FaBluetooth className={battery > 12 ? 'active' : 'inactive'} />
            <span className="status-label">BT</span>
          </span>
          <span className="status-item">
            <FaWifi className="active" />
            <span className="status-label">Wi-Fi</span>
          </span>
          <span className="status-item">
            <span className="status-dot gps-active"></span>
            <span className="status-label">GPS</span>
          </span>
          <span className="status-item">
            <span className="temp-icon">🌡️</span>
            <span className="status-label">24°C</span>
          </span>
        </div>
      </div>
      <div className="topbar-right">
        <div className="brightness-control">
          <FaSun className="brightness-icon" />
          <input 
            type="range" 
            min="10" 
            max="100" 
            value={brightness} 
            onChange={(e) => setBrightness(Number(e.target.value))}
            className="brightness-slider"
          />
          <FaMoon className="brightness-icon" />
        </div>
        <span className="topbar-battery">
          <span className="battery-icon">🔋</span>
          {battery}V
        </span>
      </div>
    </header>
  );
}

export default TopBar;