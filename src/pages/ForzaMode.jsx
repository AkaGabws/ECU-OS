import React, { memo } from 'react';
import { useCar } from '../contexts/CarContext';
import Speedometer from '../components/dashboard/Speedometer';
import CircularRPM from '../components/dashboard/CircularRPM';
import GearIndicator from '../components/dashboard/GearIndicator';
import './ForzaMode.css';

function ForzaMode() {
  const car = useCar();

  return (
    <div className="forza-mode">
      <div className="forza-grid">
        <div className="forza-speed">
          <Speedometer 
            value={car.speed} 
            unit="km/h" 
            accentColor="#ff0040"
            maxSpeed={320}
          />
        </div>
        <div className="forza-rpm">
          <CircularRPM 
            rpm={car.rpm} 
            maxRpm={9000} 
            redline={7500}
          />
        </div>
        <div className="forza-gear">
          <GearIndicator gear={car.gear} />
        </div>
        <div className="forza-info">
          <div className="forza-stats">
            <span className="stat-label">Potência</span>
            <span className="stat-value">450 cv</span>
            <span className="stat-label">Torque</span>
            <span className="stat-value">580 Nm</span>
            <span className="stat-label">0-100</span>
            <span className="stat-value">3.8s</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(ForzaMode);