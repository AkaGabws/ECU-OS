import { useState, useEffect } from 'react';

export function useBoot() {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const hasBooted = localStorage.getItem('gabrielos_booted');
    if (hasBooted) {
      setBooted(true);
    }
  }, []);

  const handleBootComplete = () => {
    setBooted(true);
    localStorage.setItem('gabrielos_booted', 'true');
  };

  return { booted, setBooted: handleBootComplete };
}