import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiUsers, 
  FiFolder, 
  FiCheckSquare, 
  FiBarChart2,
  FiSettings 
} from 'react-icons/fi';

const Sidebar = ({ isOpen }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: FiHome, label: 'Panel' },
    { path: '/contacts', icon: FiUsers, label: 'Kontaklar' },
    { path: '/projects', icon: FiFolder, label: 'Projeler' },
    { path: '/tasks', icon: FiCheckSquare, label: 'Görevler' },
    { path: '/reports', icon: FiBarChart2, label: 'Raporlar' },
    { path: '/settings', icon: FiSettings, label: 'Ayarlar' },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 999 }}
          onClick={() => document.querySelector('[data-bs-dismiss="sidebar"]')?.click()}
        />
      )}
      
      <nav className={`sidebar ${isOpen ? 'show' : ''} d-md-block`}>
        <div className="p-3">
          <ul className="nav flex-column">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li className="nav-item" key={item.path}>
                  <Link 
                    className={`nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}
                    to={item.path}
                  >
                    <Icon className="me-3" size={18} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;