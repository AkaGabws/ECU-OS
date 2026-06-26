import { useEffect, useRef } from 'react';

export function useTelemetry(setCarData) {
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCarData(prev => {
        const newSpeed = Math.min(280, Math.max(0, prev.speed + (Math.random() - 0.5) * 3));
        const newRpm = Math.min(8000, Math.max(900, prev.rpm + (Math.random() - 0.5) * 100));
        const newFuel = Math.max(0, prev.fuel - (Math.random() * 0.02));
        const newTemp = Math.min(120, Math.max(60, prev.temperature + (Math.random() - 0.5) * 0.5));
        const newBattery = Math.min(14.5, Math.max(11.5, prev.battery + (Math.random() - 0.5) * 0.1));
        
        let gear = 'N';
        if (newSpeed > 0 && newSpeed < 15) gear = '1';
        else if (newSpeed >= 15 && newSpeed < 30) gear = '2';
        else if (newSpeed >= 30 && newSpeed < 50) gear = '3';
        else if (newSpeed >= 50 && newSpeed < 70) gear = '4';
        else if (newSpeed >= 70 && newSpeed < 100) gear = '5';
        else if (newSpeed >= 100) gear = '6';

        const autonomy = Math.round((newFuel / 100) * 580);

        return {
          ...prev,
          speed: Math.round(newSpeed),
          rpm: Math.round(newRpm),
          gear,
          fuel: Math.round(newFuel * 10) / 10,
          temperature: Math.round(newTemp * 10) / 10,
          battery: Math.round(newBattery * 10) / 10,
          voltage: Math.round(newBattery * 10) / 10,
          autonomy,
          consumption: Math.round((12 + Math.random() * 4) * 10) / 10,
          engineLoad: Math.round(Math.min(100, (newRpm / 8000) * 100)),
          throttlePosition: Math.round(Math.min(100, (newSpeed / 280) * 100)),
        };
      });
    }, 100);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [setCarData]);
}