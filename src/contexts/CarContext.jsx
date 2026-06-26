import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useTelemetry } from '../hooks/useTelemetry';

const CarContext = createContext();

export function CarProvider({ children }) {
  const [carData, setCarData] = useState({
    speed: 0,
    rpm: 900,
    gear: 'N',
    fuel: 78,
    temperature: 84,
    battery: 13.8,
    voltage: 13.8,
    autonomy: 420,
    consumption: 12.5,
    engineLoad: 0,
    throttlePosition: 0,
  });

  useTelemetry(setCarData);

  const updateCarData = useCallback((newData) => {
    setCarData(prev => ({ ...prev, ...newData }));
  }, []);

  const value = useMemo(() => ({
    ...carData,
    updateCarData,
  }), [carData, updateCarData]);

  return (
    <CarContext.Provider value={value}>
      {children}
    </CarContext.Provider>
  );
}

export function useCar() {
  const context = useContext(CarContext);
  if (!context) {
    throw new Error('useCar must be used within a CarProvider');
  }
  return context;
}