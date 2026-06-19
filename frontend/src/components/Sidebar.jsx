import React from 'react';
import { authService } from '../services/api';

const Sidebar = ({ currentPage, onNavigate, onLogout, isOpen, onClose }) => {
  const handleLogoutClick = () => {
    authService.logout();
    onLogout();
    if (onClose) onClose();
  };

  const handleNavClick = (page) => {
    onNavigate(page);
    if (onClose) onClose(); // Auto-close drawer on mobile nav select
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-brand">
        <span className="sidebar-logo">📋</span>
        <span className="sidebar-brand-name">Task Manager</span>
      </div>

      <div className="sidebar-menu-label">General</div>
      <nav className="sidebar-nav">
        <button
          className={`sidebar-nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => handleNavClick('dashboard')}
        >
          <span className="sidebar-icon">📊</span>
          <span>Dashboard</span>
        </button>

        <button
          className={`sidebar-nav-item ${currentPage === 'add-task' ? 'active' : ''}`}
          onClick={() => handleNavClick('add-task')}
        >
          <span className="sidebar-icon">➕</span>
          <span>Add Task</span>
        </button>
      </nav>

      <div className="sidebar-menu-label">System</div>
      <div className="sidebar-nav" style={{ marginTop: 'auto' }}>
        <button className="sidebar-nav-item logout-btn" onClick={handleLogoutClick}>
          <span className="sidebar-icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
