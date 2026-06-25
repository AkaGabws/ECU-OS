import React from 'react';
import { 
  FaTachometerAlt, FaFlagCheckered, FaLeaf, FaRoad, 
  FaWrench, FaMoon, FaCog 
} from 'react-icons/fa';
import '../styles/Sidebar.css';

const menuItems = [
  { id: 'dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
  { id: 'forza', icon: <FaFlagCheckered />, label: 'Forza' },
  { id: 'eco', icon: <FaLeaf />, label: 'Eco' },
  { id: 'viagem', icon: <FaRoad />, label: 'Viagem' },
  { id: 'oficina', icon: <FaWrench />, label: 'Oficina' },
  { id: 'night', icon: <FaMoon />, label: 'Night' },
  { id: 'config', icon: <FaCog />, label: 'Config' },
];

const Sidebar = ({ activeMode, onModeChange }) => {
  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-text">G</span>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.id} className={activeMode === item.id ? 'active' : ''}>
            <button onClick={() => onModeChange(item.id)} title={item.label}>
              {item.icon}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;