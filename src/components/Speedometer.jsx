import React from 'react';
import '../styles/Speedometer.css';

const Speedometer = ({ value, unit = 'km/h', accentColor = '#e10600' }) => {
  return (
    <div className="speedometer" style={{ '--accent': accentColor }}>
      <span className="speed-value">{value}</span>
      <span className="speed-unit">{unit}</span>
      <div className="speed-ring" />
    </div>
  );
};

export default Speedometer;