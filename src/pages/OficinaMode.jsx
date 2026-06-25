import React from 'react';
import { FaWrench, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import mockData from '../data/mockData';
import '../styles/OficinaMode.css';

const OficinaMode = () => {
  const { rpm, engineTemp, batteryVoltage, sensors, diagnostics } = mockData;
  return (
    <div className="mode-content oficina-mode">
      <h2 className="mode-title"><FaWrench /> Oficina</h2>
      <div className="diagnostics-status">
        {diagnostics.checkEngine ? (
          <div className="check-engine on">
            <FaExclamationTriangle /> Check Engine
          </div>
        ) : (
          <div className="check-engine off">
            <FaCheckCircle /> Sistemas OK
          </div>
        )}
      </div>
      <div className="sensor-grid">
        <div className="sensor-item">RPM: <span>{rpm}</span></div>
        <div className="sensor-item">Temp. Motor: <span>{engineTemp}°C</span></div>
        <div className="sensor-item">Bateria: <span>{batteryVoltage}V</span></div>
        <div className="sensor-item">Acelerador: <span>{sensors.throttlePosition}%</span></div>
        <div className="sensor-item">O2: <span>{sensors.o2Voltage}V</span></div>
        <div className="sensor-item">Admissão: <span>{sensors.intakeTemp}°C</span></div>
        <div className="sensor-item">Press. Comb.: <span>{sensors.fuelPressure} bar</span></div>
        <div className="sensor-item">Carga Motor: <span>{sensors.engineLoad}%</span></div>
      </div>
      <div className="obd-placeholder">
        <p>🔌 Preparado para integração OBD2</p>
        <p className="small">Conecte via ESP32 / ELM327</p>
      </div>
    </div>
  );
};

export default OficinaMode;