import React, { memo } from 'react';
import { FaThermometerHalf } from 'react-icons/fa';
import './TemperatureCard.css';

function TemperatureCard({ value }) {
  const getColor = () => {
    if (value < 70) return '#00aaff';
    if (value < 85) return '#00ff88';
    if (value < 100) return '#ffcc00';
    if (value < 110) return '#ff6600';
    return '#ff0040';
  };

  return (
    <div className="temperature-card card">
      <div className="card-header">
        <FaThermometerHalf className="card-icon" style={{ color: getColor() }} />
        <span className="card-title">Temperatura</span>
      </div>
      <div className="card-content">
        <span className="temp-value" style={{ color: getColor() }}>
          {Math.round(value)}°C
        </span>
      </div>
    </div>
  );
}

export default memo(TemperatureCard);