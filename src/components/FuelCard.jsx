import React from 'react';
import { FaGasPump } from 'react-icons/fa';
import '../styles/FuelCard.css';

const FuelCard = ({ percent, range }) => {
  return (
    <div className="fuel-card">
      <div className="card-icon"><FaGasPump /></div>
      <div className="fuel-data">
        <div className="fuel-percent">{percent}%</div>
        <div className="fuel-range">{range} km</div>
      </div>
      <div className="fuel-bar">
        <div className="fuel-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default FuelCard;