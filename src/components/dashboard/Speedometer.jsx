import React, { memo } from 'react';
import { motion } from 'framer-motion';
import './Speedometer.css';

function Speedometer({ value, unit = 'km/h', accentColor = '#e10600', maxSpeed = 280 }) {
  const percentage = Math.min(100, (value / maxSpeed) * 100);
  const rotation = -90 + (percentage / 100) * 180;

  return (
    <div className="speedometer">
      <svg className="speedometer-svg" viewBox="0 0 200 200">
        {/* Fundo do arco */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="12"
          strokeDasharray="267"
          strokeDashoffset="0"
          transform="rotate(-90 100 100)"
        />
        {/* Arco de velocidade */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke={accentColor}
          strokeWidth="12"
          strokeDasharray="267"
          strokeDashoffset={267 - (percentage / 100) * 267}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          style={{
            transition: 'stroke-dashoffset 0.1s ease-out',
          }}
        />
        {/* Marcadores */}
        {[0, 40, 80, 120, 160, 200, 240, 280].map((speed) => {
          const angle = -90 + (speed / maxSpeed) * 180;
          const x = 100 + 75 * Math.cos((angle * Math.PI) / 180);
          const y = 100 + 75 * Math.sin((angle * Math.PI) / 180);
          return (
            <text
              key={speed}
              x={x}
              y={y + 4}
              textAnchor="middle"
              className="speedometer-tick"
              fontSize="10"
              fill="rgba(255,255,255,0.6)"
            >
              {speed}
            </text>
          );
        })}
        {/* Agulha */}
        <motion.line
          x1="100"
          y1="100"
          x2="100"
          y2="25"
          stroke={accentColor}
          strokeWidth="3"
          strokeLinecap="round"
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: '100px 100px',
            transition: 'transform 0.1s ease-out',
          }}
        />
        {/* Centro */}
        <circle cx="100" cy="100" r="10" fill={accentColor} />
        <circle cx="100" cy="100" r="6" fill="#1a1a2e" />
      </svg>
      <div className="speedometer-value">
        <motion.span 
          className="speed-number"
          key={value}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.1 }}
        >
          {Math.round(value)}
        </motion.span>
        <span className="speed-unit">{unit}</span>
      </div>
    </div>
  );
}

export default memo(Speedometer);