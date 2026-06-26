import React, { memo } from 'react';
import { FaBolt } from 'react-icons/fa';
import './BatteryCard.css';

function BatteryCard({ voltage }) {
  const getStatus = () => {
    if (voltage >= 13.5) return 'Ótima';
    if (voltage >= 12.5) return 'Boa';
    if (voltage >= 11.8) return 'Atenção';
    return 'Crítica';
  };

  const getColor = () => {
    if (voltage >= 13.5) return '#00ff88';
    if (voltage >= 12.5) return '#ffcc00';
    if (voltage >= 11.8) return '#ff6600';
    return '#ff0040';
  };

  return (
    <div className="battery-card card">
      <div className="card-header">
        <FaBolt className="card-icon" style={{ color: getColor() }} />
        <span className="card-title">Bateria</span>
      </div>
      <div className="card-content">
        <span className="battery-voltage" style={{ color: getColor() }}>
          {voltage}V
        </span>
        <span className="battery-status">{getStatus()}</span>
      </div>
    </div>
  );
}

export default memo(BatteryCard);