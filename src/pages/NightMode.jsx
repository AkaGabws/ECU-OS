import React from 'react';
import Speedometer from '../components/Speedometer';
import GearIndicator from '../components/GearIndicator';
import mockData from '../data/mockData';
import '../styles/NightMode.css';

const NightMode = () => {
  const { speed, gear } = mockData;
  return (
    <div className="mode-content night-mode">
      <div className="night-speed-container">
        <Speedometer value={speed} unit="km/h" accentColor="#fff" />
        <GearIndicator gear={gear} />
      </div>
      <div className="night-footer">
        <span>GABRIEL OS</span>
      </div>
    </div>
  );
};

export default NightMode;