import React, { memo } from 'react';
import './ShiftLights.css';

function ShiftLights({ rpm, redline = 7000 }) {
  const totalLights = 10;
  const threshold = redline * 0.7;
  const maxRpm = redline * 1.1;

  const getActiveLights = () => {
    if (rpm < threshold) return 0;
    const progress = (rpm - threshold) / (maxRpm - threshold);
    return Math.min(totalLights, Math.floor(progress * totalLights));
  };

  const activeLights = getActiveLights();

  const getLightColor = (index) => {
    const isActive = index < activeLights;
    if (!isActive) return 'inactive';
    if (index < 3) return 'green';
    if (index < 7) return 'yellow';
    return 'red';
  };

  return (
    <div className="shift-lights">
      {Array.from({ length: totalLights }).map((_, index) => (
        <div
          key={index}
          className={`shift-light ${getLightColor(index)}`}
        />
      ))}
    </div>
  );
}

export default memo(ShiftLights);