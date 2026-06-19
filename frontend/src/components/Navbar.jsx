import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { authService } from '../services/api';

const Navbar = ({ user, onLogout, onToggleSidebar }) => {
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
        <div className="navbar-inner-left">
          {/* Hamburger Menu Toggle Button (Visible on Mobile only) */}
          {user && (
            <button
              className="menu-toggle-btn"
              onClick={onToggleSidebar}
              title="Open Navigation"
              aria-label="Toggle navigation menu"
            >
              ☰
            </button>
          )}

          {/* Larkon-style Welcome & Mock Search bar */}
          <div className="mock-header-search">
            <span className="search-icon" style={{ zIndex: 1 }}>🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder="Search actions or tasks..."
              style={{ backgroundColor: 'var(--bg-input)' }}
              readOnly
            />
          </div>
        </div>

        {user && (
          <div className="nav-controls">
            {/* Theme Switcher Toggle */}
            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme}
              title={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Profile Avatar */}
            <div className="nav-user">
              <div className="user-avatar" title={`Active Session: ${user.username}`}>
                {getInitials(user.username)}
              </div>
              <span className="username" style={{ display: 'none', md: 'inline' }}>
                {user.username}
              </span>
            </div>

            {/* Quick Logout Button */}
            <button className="btn btn-outline" onClick={handleLogoutClick} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
