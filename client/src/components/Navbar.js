import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FiMenu, FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        <button 
          className="btn btn-link d-md-none me-2" 
          onClick={toggleSidebar}
        >
          <FiMenu size={24} />
        </button>
        
        <Link className="navbar-brand fw-bold" to="/dashboard">
          İş Geliştirme Platformu
        </Link>
        
        <div className="navbar-nav ms-auto">
          <div className="nav-item dropdown">
            <button 
              className="btn btn-link nav-link dropdown-toggle d-flex align-items-center" 
              id="navbarDropdown" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              <FiUser className="me-2" />
              {user?.name}
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
              <li>
                <Link className="dropdown-item" to="/profile">
                  <FiUser className="me-2" />
                  Profil
                </Link>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button className="dropdown-item" onClick={logout}>
                  <FiLogOut className="me-2" />
                  Çıkış Yap
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;