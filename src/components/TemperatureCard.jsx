import React from 'react';
import { FaThermometerHalf } from 'react-icons/fa';
import '../styles/TemperatureCard.css';

const TemperatureCard = ({ temp, label = 'Motor' }) => {
  return (
    <div className="temp-card">
      <FaThermometerHalf className="temp-icon" />
      <span className="temp-value">{temp}°C</span>
      <span className="temp-label">{label}</span>
    </div>
  );
};

export default TemperatureCard;