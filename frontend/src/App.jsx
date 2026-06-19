import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import { ThemeProvider } from './context/ThemeContext';
import { authService } from './services/api';

function AppContent() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [initializing, setInitializing] = useState(true);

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
      {user ? (
        <div className="portal-layout">
          {/* Larkon Sidebar Layout */}
          <Sidebar
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onLogout={handleLogout}
          />
          
          <div className="portal-body">
            {/* Top Navigation Bar Header */}
            <Navbar user={user} onLogout={handleLogout} />
            
            {/* Scrollable Content Workspace */}
            <main className="portal-content">
              {renderPage()}
            </main>

            <footer className="portal-footer">
              <p>&copy; {new Date().getFullYear()} Larkon Portal. All rights reserved.</p>
              <p style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>Designed with ❤️ for premium quality evaluation.</p>
            </footer>
          </div>
        </div>
      ) : (
        /* Authenication screen centered in gradient theme */
        <main className="auth-layout">
          <div>
            <div className="auth-brand fade-in">
              <span className="auth-brand-logo">🛒</span>
              <span className="auth-brand-name">Larkon Portal</span>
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
