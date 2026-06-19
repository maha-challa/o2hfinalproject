import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { authService } from '../services/api';

const Navbar = ({ user, onLogout }) => {
  const { darkMode, toggleTheme } = useTheme();

  const handleLogoutClick = () => {
    authService.logout();
    onLogout();
  };

  const getInitials = (username) => {
    if (!username) return 'U';
    return username.charAt(0).toUpperCase();
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="nav-brand">
          <span>📝</span>
          <span>o2h Task Portal</span>
        </div>

        {user && (
          <div className="nav-controls">
            <div className="nav-user">
              <div className="user-avatar" title={`Logged in as ${user.username}`}>
                {getInitials(user.username)}
              </div>
              <span className="username">{user.username}</span>
            </div>

            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            <button className="btn btn-outline" onClick={handleLogoutClick}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
