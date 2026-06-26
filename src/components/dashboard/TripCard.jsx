import React, { memo } from 'react';
import { FaRoad } from 'react-icons/fa';
import './TripCard.css';

function TripCard({ distance, consumption }) {
  return (
    <div className="trip-card card">
      <div className="card-header">
        <FaRoad className="card-icon" />
        <span className="card-title">Viagem</span>
      </div>
      <div className="card-content">
        <div className="trip-info">
          <span className="trip-distance">{distance} km</span>
          <span className="trip-consumption">{consumption} km/L</span>
        </div>
      </div>
    </div>
  );
}

export default memo(TripCard);