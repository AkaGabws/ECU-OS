import React from 'react';
import Speedometer from '../components/Speedometer';
import GearIndicator from '../components/GearIndicator';
import FuelCard from '../components/FuelCard';
import BatteryCard from '../components/BatteryCard';
import TemperatureCard from '../components/TemperatureCard';
import mockData from '../data/mockData';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { speed, gear, fuelPercent, range, batteryVoltage, engineTemp } = mockData;
  return (
    <div className="mode-content dashboard-mode">
      <h2 className="mode-title">Dashboard</h2>
      <div className="dashboard-overview">
        <div className="dash-speed">
          <Speedometer value={speed} accentColor="#2196f3" />
          <GearIndicator gear={gear} />
        </div>
        <div className="dash-cards">
          <FuelCard percent={fuelPercent} range={range} />
          <BatteryCard voltage={batteryVoltage} />
          <TemperatureCard temp={engineTemp} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;