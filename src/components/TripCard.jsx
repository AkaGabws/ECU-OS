import React from 'react';
import { FaMapMarkerAlt, FaClock, FaDollarSign, FaGasPump } from 'react-icons/fa';
import '../styles/TripCard.css';

const TripCard = ({ distance, eta, cost, consumption }) => {
  return (
    <div className="trip-card">
      <div className="trip-row">
        <FaMapMarkerAlt /> <span>{distance} km</span>
      </div>
      <div className="trip-row">
        <FaClock /> <span>{eta}</span>
      </div>
      <div className="trip-row">
        <FaDollarSign /> <span>R$ {cost}</span>
      </div>
      <div className="trip-row">
        <FaGasPump /> <span>{consumption} km/L</span>
      </div>
    </div>
  );
};

export default TripCard;