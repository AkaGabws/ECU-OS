import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
//import BootScreen from './components/BootScreen';
import { useBoot } from './hooks/useBoot';
import './App.css';

// Lazy loading das páginas
const Dashboard = lazy(() => import('./pages/Dashboard'));
const ForzaMode = lazy(() => import('./pages/ForzaMode'));
const EcoMode = lazy(() => import('./pages/EcoMode'));
const ViagemMode = lazy(() => import('./pages/ViagemMode'));
const OficinaMode = lazy(() => import('./pages/OficinaMode'));
const NightMode = lazy(() => import('./pages/NightMode'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  const { booted, setBooted } = useBoot();

  if (!booted) {
    return <BootScreen onComplete={() => setBooted(true)} />;
  }

  return (
    <DashboardLayout>
      <Suspense fallback={<div className="loading-screen">Carregando...</div>}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/forza" element={<ForzaMode />} />
          <Route path="/eco" element={<EcoMode />} />
          <Route path="/viagem" element={<ViagemMode />} />
          <Route path="/oficina" element={<OficinaMode />} />
          <Route path="/night" element={<NightMode />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </DashboardLayout>
  );
}

export default App;