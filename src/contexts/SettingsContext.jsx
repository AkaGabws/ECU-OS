import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('gabrielos_settings');
    return saved ? JSON.parse(saved) : {
      language: 'pt-BR',
      units: 'metric',
      volume: 70,
      brightness: 100,
      autoNightMode: true,
      showShiftLights: true,
    };
  });

  useEffect(() => {
    localStorage.setItem('gabrielos_settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = useCallback((newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const value = useMemo(() => ({
    settings,
    updateSettings,
  }), [settings, updateSettings]);

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}