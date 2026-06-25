import React from 'react';
import { FaLeaf } from 'react-icons/fa';
import mockData from '../data/mockData';
import '../styles/EcoMode.css';

const EcoMode = () => {
  const { avgConsumption, instantConsumption, range, efficiency, consumptionHistory } = mockData;
  return (
    <div className="mode-content eco-mode">
      <h2 className="mode-title"><FaLeaf /> ECO Mode</h2>
      <div className="eco-cards">
        <div className="eco-card">
          <span className="eco-label">Média</span>
          <span className="eco-value">{avgConsumption} km/L</span>
        </div>
        <div className="eco-card">
          <span className="eco-label">Instantâneo</span>
          <span className="eco-value">{instantConsumption} km/L</span>
        </div>
        <div className="eco-card">
          <span className="eco-label">Autonomia</span>
          <span className="eco-value">{range} km</span>
        </div>
        <div className="eco-card">
          <span className="eco-label">Eficiência</span>
          <div className="efficiency-bar">
            <div className="efficiency-fill" style={{ width: `${efficiency}%` }} />
          </div>
          <span className="eco-value">{efficiency}%</span>
        </div>
      </div>
      <div className="history-chart">
        <h3>Histórico de consumo (km/L)</h3>
        <div className="chart-bars">
          {consumptionHistory.map((val, idx) => (
            <div key={idx} className="chart-bar" style={{ height: `${val * 10}px` }}>
              <span>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EcoMode;