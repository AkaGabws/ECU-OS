import React, { memo } from 'react';
import { motion } from 'framer-motion';
import ShiftLights from './ShiftLights';
import './CircularRPM.css';

function CircularRPM({ rpm, maxRpm = 8000, redline = 7000 }) {
  const percentage = Math.min(100, (rpm / maxRpm) * 100);
  const rotation = -90 + (percentage / 100) * 360;

  // Cores baseadas no RPM
  const getColor = () => {
    if (rpm > redline) return '#ff0040';
    if (rpm > redline * 0.85) return '#ff6600';
    if (rpm > redline * 0.7) return '#ffcc00';
    return '#00ff88';
  };

  const color = getColor();

  return (
    <div className="circular-rpm">
      <svg className="rpm-svg" viewBox="0 0 200 200">
        {/* Anel de fundo */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="16"
        />
        {/* Anel de RPM */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeDasharray="502"
          strokeDashoffset={502 - (percentage / 100) * 502}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 0.1s ease-out, stroke 0.3s ease',
          }}
        />
        {/* Glow effect */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeDasharray="502"
          strokeDashoffset={502 - (percentage / 100) * 502}
          strokeLinecap="round"
          opacity="0.3"
          filter="url(#glow)"
          style={{
            transition: 'stroke-dashoffset 0.1s ease-out',
          }}
        />
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>
      <div className="rpm-value">
        <motion.span 
          className="rpm-number"
          key={rpm}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.1 }}
        >
          {Math.round(rpm)}
        </motion.span>
        <span className="rpm-label">RPM</span>
      </div>
      <ShiftLights rpm={rpm} redline={redline} />
    </div>
  );
}

export default memo(CircularRPM);