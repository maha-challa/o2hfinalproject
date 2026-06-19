import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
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
      <Navbar user={user} onLogout={handleLogout} />
      
      <main className="main-content">
        {renderPage()}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} o2h Full Stack Assessment. All rights reserved.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Designed with ❤️ for premium quality evaluation.</p>
      </footer>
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
