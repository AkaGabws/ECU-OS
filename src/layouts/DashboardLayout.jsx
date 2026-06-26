import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import BottomBar from '../components/layout/BottomBar';
import './DashboardLayout.css';

function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <main className="page-content">
          {children}
        </main>
        <BottomBar />
      </div>
    </div>
  );
}

export default DashboardLayout;