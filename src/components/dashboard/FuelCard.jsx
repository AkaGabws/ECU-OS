import React, { memo } from 'react';
import { FaGasPump } from 'react-icons/fa';
import './FuelCard.css';

function FuelCard({ percent, range }) {
  return (
    <div className="fuel-card card">
      <div className="card-header">
        <FaGasPump className="card-icon" />
        <span className="card-title">Combustível</span>
      </div>
      <div className="card-content">
        <div className="fuel-bar">
          <div 
            className="fuel-fill" 
            style={{ width: `${Math.min(100, percent)}%` }}
          />
        </div>
        <div className="fuel-info">
          <span className="fuel-percent">{Math.round(percent)}%</span>
          <span className="fuel-range">{range} km</span>
        </div>
      </div>
    </div>
  );
}

export default memo(FuelCard);