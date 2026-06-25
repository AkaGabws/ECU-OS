import React from 'react';
import Speedometer from '../components/Speedometer';
import GearIndicator from '../components/GearIndicator';
import RPMBar from '../components/RPMBar';
import TemperatureCard from '../components/TemperatureCard';
import BatteryCard from '../components/BatteryCard';
import mockData from '../data/mockData';
import '../styles/ForzaMode.css';

const ForzaMode = () => {
  const { speed, rpm, gear, engineTemp, batteryVoltage } = mockData;
  return (
    <div className="mode-content forza-mode">
      <div className="speed-gear-container">
        <Speedometer value={speed} accentColor="#e10600" />
        <GearIndicator gear={gear} />
      </div>
      <RPMBar rpm={rpm} shiftLight={rpm > 6500} />
      <div className="secondary-cards">
        <TemperatureCard temp={engineTemp} />
        <BatteryCard voltage={batteryVoltage} />
      </div>
    </div>
  );
};

export default ForzaMode;