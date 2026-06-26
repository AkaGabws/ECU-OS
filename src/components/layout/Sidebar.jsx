import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaTachometerAlt, 
  FaRocket, 
  FaLeaf, 
  FaRoute, 
  FaWrench, 
  FaMoon, 
  FaCog 
} from 'react-icons/fa';
import { useTheme } from '../../contexts/ThemeContext';
import './Sidebar.css';

function Sidebar() {
  const { currentTheme } = useTheme();

  const menuItems = [
    { path: '/', icon: FaTachometerAlt, label: 'Dashboard' },
    { path: '/forza', icon: FaRocket, label: 'Forza' },
    { path: '/eco', icon: FaLeaf, label: 'Eco' },
    { path: '/viagem', icon: FaRoute, label: 'Viagem' },
    { path: '/oficina', icon: FaWrench, label: 'Oficina' },
    { path: '/night', icon: FaMoon, label: 'Night' },
    { path: '/settings', icon: FaCog, label: 'Config' },
  ];

  return (
    <nav className={`sidebar theme-${currentTheme}`}>
      <div className="sidebar-brand">
        <span className="brand-icon">🚗</span>
        <span className="brand-text">GABRIEL OS</span>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map(({ path, icon: Icon, label }) => (
          <li key={path}>
            <NavLink 
              to={path} 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon className="sidebar-icon" />
              <span className="sidebar-label">{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="sidebar-footer">
        <div className="sidebar-status">
          <span className="status-dot online"></span>
          <span>Sistema</span>
        </div>
      </div>
    </nav>
  );
}

export default Sidebar;