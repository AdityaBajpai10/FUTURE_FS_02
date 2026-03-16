import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container">
        <a href="/" className="logo">
          📊 Mini CRM
        </a>

        {user && (
          <nav className="nav-links">
            <a href="/dashboard">Dashboard</a>
            <a href="/leads">Leads</a>
            <span style={{ color: 'var(--light-text)' }}>Welcome, {user.username}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
