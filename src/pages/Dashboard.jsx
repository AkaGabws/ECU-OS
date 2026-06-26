import React, { memo } from 'react';
import { useCar } from '../contexts/CarContext';
import { useTheme } from '../contexts/ThemeContext';
import Speedometer from '../components/dashboard/Speedometer';
import CircularRPM from '../components/dashboard/CircularRPM';
import GearIndicator from '../components/dashboard/GearIndicator';
import FuelCard from '../components/dashboard/FuelCard';
import BatteryCard from '../components/dashboard/BatteryCard';
import TemperatureCard from '../components/dashboard/TemperatureCard';
import TripCard from '../components/dashboard/TripCard';
import './Dashboard.css';

function Dashboard() {
  const car = useCar();
  const { currentTheme } = useTheme();

  return (
    <div className={`dashboard-page theme-${currentTheme}`}>
      <div className="dashboard-grid">
        {/* Centro - Velocidade */}
        <div className="dash-center">
          <Speedometer 
            value={car.speed} 
            unit="km/h" 
            accentColor={currentTheme === 'forza' ? '#ff0040' : '#e10600'}
          />
        </div>

        {/* Esquerda - RPM */}
        <div className="dash-left">
          <CircularRPM 
            rpm={car.rpm} 
            maxRpm={8000} 
            redline={7000}
          />
        </div>

        {/* Direita - Marcha */}
        <div className="dash-right">
          <GearIndicator gear={car.gear} />
        </div>

        {/* Inferior - Cards */}
        <div className="dash-bottom">
          <FuelCard percent={car.fuel} range={car.autonomy} />
          <TemperatureCard value={car.temperature} />
          <BatteryCard voltage={car.battery} />
          <TripCard 
            distance={car.autonomy} 
            consumption={car.consumption}
          />
        </div>
      </div>
    </div>
  );
}

export default memo(Dashboard);