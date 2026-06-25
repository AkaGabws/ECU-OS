import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ForzaMode from './pages/ForzaMode';
import EcoMode from './pages/EcoMode';
import ViagemMode from './pages/ViagemMode';
import OficinaMode from './pages/OficinaMode';
import NightMode from './pages/NightMode';
import Configuracoes from './pages/Configuracoes';
import BootScreen from './components/BootScreen';
import './App.css';

const App = () => {
  const [booted, setBooted] = useState(false);
  const [activeMode, setActiveMode] = useState('dashboard');

  if (!booted) {
    return <BootScreen onFinish={() => setBooted(true)} />;
  }

  const renderMode = () => {
    switch (activeMode) {
      case 'dashboard': return <Dashboard />;
      case 'forza': return <ForzaMode />;
      case 'eco': return <EcoMode />;
      case 'viagem': return <ViagemMode />;
      case 'oficina': return <OficinaMode />;
      case 'night': return <NightMode />;
      case 'config': return <Configuracoes />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeMode={activeMode} onModeChange={setActiveMode} />
      <main className="main-content">
        {renderMode()}
      </main>
    </div>
  );
};

export default App;