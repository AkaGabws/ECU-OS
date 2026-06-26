import React, { memo } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { useTheme } from '../contexts/ThemeContext';
import './Settings.css';

function Settings() {
  const { settings, updateSettings } = useSettings();
  const { currentTheme, changeTheme, THEMES } = useTheme();

  const handleToggle = (key) => {
    updateSettings({ [key]: !settings[key] });
  };

  const handleRange = (key, value) => {
    updateSettings({ [key]: Number(value) });
  };

  return (
    <div className="settings-page">
      <h1 className="settings-title">Configurações</h1>
      
      <div className="settings-section">
        <h2>Tema</h2>
        <div className="settings-grid">
          {Object.values(THEMES).map((theme) => (
            <button
              key={theme}
              className={`theme-btn ${currentTheme === theme ? 'active' : ''}`}
              onClick={() => changeTheme(theme)}
            >
              <span className={`theme-dot theme-${theme}`} />
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h2>Preferências</h2>
        <div className="setting-item">
          <label>Modo Noturno Automático</label>
          <input
            type="checkbox"
            checked={settings.autoNightMode}
            onChange={() => handleToggle('autoNightMode')}
          />
        </div>
        <div className="setting-item">
          <label>Luzes de Troca</label>
          <input
            type="checkbox"
            checked={settings.showShiftLights}
            onChange={() => handleToggle('showShiftLights')}
          />
        </div>
        <div className="setting-item">
          <label>Volume</label>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.volume}
            onChange={(e) => handleRange('volume', e.target.value)}
          />
          <span>{settings.volume}%</span>
        </div>
      </div>

      <div className="settings-section">
        <h2>Sobre</h2>
        <p className="about-text">GABRIEL OS v2.0</p>
        <p className="about-text">Sistema Operacional Automotivo</p>
        <p className="about-text">© 2026 Gabriel Marques</p>
      </div>
    </div>
  );
}

export default memo(Settings);