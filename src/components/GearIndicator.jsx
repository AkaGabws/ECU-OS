import React from 'react';
import '../styles/GearIndicator.css';

const GearIndicator = ({ gear }) => {
  const gearMap = { 0: 'N', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6' };
  return (
    <div className="gear-indicator">
      <span className="gear-number">{gearMap[gear] || 'N'}</span>
    </div>
  );
};

export default GearIndicator;