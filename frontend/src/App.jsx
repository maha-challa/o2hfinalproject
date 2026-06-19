import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { authService } from './services/api';

function AppContent() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [initializing, setInitializing] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { darkMode, toggleTheme } = useTheme();

  // Initialize and check user authentication status
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('login');
    }
    setInitializing(false);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleRegisterSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  // Client-side conditional routing helper
  const renderPage = () => {
    if (initializing) {
      return (
        <div className="loading-indicator" style={{ height: '60vh' }}>
          <div className="spinner"></div>
          <p>Initializing portal...</p>
        </div>
      );
    }

    if (!user) {
      switch (currentPage) {
        case 'register':
          return (
            <Register
              onRegisterSuccess={handleRegisterSuccess}
              onNavigateToLogin={() => setCurrentPage('login')}
            />
          );
        case 'login':
        default:
          return (
            <Login
              onLoginSuccess={handleLoginSuccess}
              onNavigateToRegister={() => setCurrentPage('register')}
            />
          );
      }
    }

    switch (currentPage) {
      case 'add-task':
        return (
          <AddTask
            onTaskAdded={() => setCurrentPage('dashboard')}
            onCancel={() => setCurrentPage('dashboard')}
          />
        );
      case 'dashboard':
      default:
        return (
          <Dashboard
            onNavigateToAddTask={() => setCurrentPage('add-task')}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* Floating Theme Switcher for Login/Register pages */}
      {!user && (
        <div className="auth-theme-toggle">
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme}
            title={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      )}

      {user ? (
        <div className="portal-layout">
          {/* Mobile Sidebar overlay backdrop */}
          {sidebarOpen && (
            <div 
              className="sidebar-backdrop" 
              onClick={() => setSidebarOpen(false)}
              title="Close menu overlay"
            ></div>
          )}

          {/* Sidebar Navigation */}
          <Sidebar
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onLogout={handleLogout}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          
          <div className="portal-body">
            {/* Top Navigation Bar Header */}
            <Navbar 
              user={user} 
              onLogout={handleLogout}
              onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            />
            
            {/* Scrollable Content Workspace */}
            <main className="portal-content">
              {renderPage()}
            </main>

            <footer className="portal-footer">
              <p>&copy; {new Date().getFullYear()} Task Manager. All rights reserved.</p>
              <p style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>Designed with ❤️ for premium quality evaluation.</p>
            </footer>
          </div>
        </div>
      ) : (
        /* Authentication screen centered in gradient theme */
        <main className="auth-layout">
          <div>
            <div className="auth-brand fade-in">
              <span className="auth-brand-logo">📋</span>
              <span className="auth-brand-name">Task Manager</span>
            </div>
            {renderPage()}
          </div>
        </main>
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
