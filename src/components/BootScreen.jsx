import React, { useState, useEffect } from 'react';
import '../styles/BootScreen.css';

const BootScreen = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 600);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="boot-screen">
      <div className="boot-logo">
        <h1 className="boot-title">GABRIEL OS</h1>
        <p className="boot-subtitle">Fiat Palio EDX 1997</p>
        <p className="boot-subtitle">Inicializando sistemas...</p>
        <div className="boot-progress-bar">
          <div className="boot-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="boot-percent">{progress}%</p>
      </div>
    </div>
  );
};

export default BootScreen;