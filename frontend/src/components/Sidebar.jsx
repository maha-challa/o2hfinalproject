import React from 'react';
import { authService } from '../services/api';

const Sidebar = ({ currentPage, onNavigate, onLogout }) => {
  const handleLogoutClick = () => {
    authService.logout();
    onLogout();
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo">🛒</span>
        <span className="sidebar-brand-name">Larkon Portal</span>
      </div>

      <div className="sidebar-menu-label">General</div>
      <nav className="sidebar-nav">
        <button
          className={`sidebar-nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          <span className="sidebar-icon">📊</span>
          <span>Dashboard</span>
        </button>

        <button
          className={`sidebar-nav-item ${currentPage === 'add-task' ? 'active' : ''}`}
          onClick={() => onNavigate('add-task')}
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
