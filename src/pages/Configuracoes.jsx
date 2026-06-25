import React from 'react';
import { FaCog, FaSpotify, FaMapMarkedAlt, FaWaze, FaLock, FaCar, FaTint, FaLightbulb } from 'react-icons/fa';
import '../styles/Configuracoes.css';

const Configuracoes = () => {
  const futuro = (name) => (
    <div className="future-feature">
      <span>{name}</span>
      <span className="badge">Em breve</span>
    </div>
  );

  return (
    <div className="mode-content config-mode">
      <h2 className="mode-title"><FaCog /> Configurações</h2>
      <div className="config-sections">
        <div className="config-group">
          <h3>Funcionalidades futuras</h3>
          <div className="features-grid">
            {futuro(<><FaSpotify /> Spotify</>)}
            {futuro(<><FaMapMarkedAlt /> GPS</>)}
            {futuro(<><FaWaze /> Waze</>)}
            {futuro(<><FaMapMarkedAlt /> Google Maps</>)}
            {futuro(<><FaCar /> Vidros elétricos</>)}
            {futuro(<><FaLock /> Travas</>)}
            {futuro(<><FaCar /> Sensor de ré</>)}
            {futuro(<><FaCar /> Câmera de ré</>)}
            {futuro(<><FaCar /> RFID</>)}
            {futuro(<><FaLock /> Senha ignição</>)}
            {futuro(<><FaCar /> Monitor bateria</>)}
            {futuro(<><FaCar /> Pressão pneus</>)}
            {futuro(<><FaTint /> Sensor chuva</>)}
            {futuro(<><FaLightbulb /> Sensor luminosidade</>)}
          </div>
        </div>
        <div className="config-group">
          <h3>Ajustes atuais</h3>
          <label className="toggle-row">
            <span>Modo noturno automático</span>
            <input type="checkbox" disabled />
          </label>
          <label className="toggle-row">
            <span>Unidade de velocidade</span>
            <select disabled>
              <option>km/h</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Configuracoes;