import React, { memo } from 'react';
import { motion } from 'framer-motion';
import './GearIndicator.css';

function GearIndicator({ gear }) {
  const gearMap = {
    'N': 'N',
    '1': '1',
    '2': '2',
    '3': '3',
    '4': '4',
    '5': '5',
    '6': '6',
    'R': 'R',
    'P': 'P',
  };

  const displayGear = gearMap[gear] || 'N';

  return (
    <div className="gear-indicator">
      <motion.div
        key={displayGear}
        initial={{ scale: 0.8, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.15 }}
        className="gear-display"
      >
        {displayGear}
      </motion.div>
      <span className="gear-label">MARCHA</span>
    </div>
  );
}

export default memo(GearIndicator);