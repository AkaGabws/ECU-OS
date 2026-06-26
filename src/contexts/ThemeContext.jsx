import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';

const ThemeContext = createContext();

const THEMES = {
  DASHBOARD: 'dashboard',
  FORZA: 'forza',
  ECO: 'eco',
  VIAGEM: 'viagem',
  OFICINA: 'oficina',
  NIGHT: 'night',
};

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState(THEMES.DASHBOARD);
  const [brightness, setBrightness] = useState(100);

  const changeTheme = useCallback((theme) => {
    setCurrentTheme(theme);
    document.body.className = `theme-${theme}`;
  }, []);

  const value = useMemo(() => ({
    currentTheme,
    brightness,
    setBrightness,
    changeTheme,
    THEMES,
  }), [currentTheme, brightness, changeTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}