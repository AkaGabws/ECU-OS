import React from 'react';
import '../styles/RPMBar.css';

const RPMBar = ({ rpm, maxRPM = 8000, shiftLight = false }) => {
  const percent = Math.min((rpm / maxRPM) * 100, 100);
  const segments = Array.from({ length: 20 }, (_, i) => i + 1);
  const activeSegments = Math.floor((percent / 100) * segments.length);

  return (
    <div className={`rpm-bar ${shiftLight ? 'shift-light-active' : ''}`}>
      <div className="rpm-label">RPM</div>
      <div className="rpm-segments">
        {segments.map((seg) => (
          <div
            key={seg}
            className={`rpm-segment ${seg <= activeSegments ? 'active' : ''}`}
            style={{
              backgroundColor:
                seg <= activeSegments
                  ? seg > 16
                    ? '#ff1744'
                    : seg > 12
                    ? '#ff9100'
                    : '#00e676'
                  : '#333',
            }}
          />
        ))}
      </div>
      <div className="rpm-value">{rpm}</div>
    </div>
  );
};

export default RPMBar;