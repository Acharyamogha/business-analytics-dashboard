import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Insights from './pages/Insights';
import InquiryForm from './pages/InquiryForm';
import './App.css';

export default function App() {
  const [route, setRoute] = useState(() => {
    const token = localStorage.getItem('token');
    return token ? 'inquiries' : 'inquiry-form';
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  function handleLoginSuccess(newToken) {
    setToken(newToken);
    setRoute('inquiries');
  }

  function handleLogout() {
    setToken(null);
    setRoute('inquiry-form');
  }

  function handleDashboardNavigate(view) {
    setRoute(view);
  }

  return (
    <div className="app">
      <nav className="app-nav">
        <div className="nav-brand">Business Analytics</div>
        <div className="nav-links">
          <button
            className={route === 'inquiry-form' ? 'active' : ''}
            onClick={() => setRoute('inquiry-form')}
          >
            Contact Us
          </button>
          {!token ? (
            <button
              className={route === 'login' ? 'active' : ''}
              onClick={() => setRoute('login')}
            >
              Admin Login
            </button>
          ) : null}
        </div>
      </nav>

      <div className="app-content">
        {route === 'login' && (
          <LoginPage onLoginSuccess={handleLoginSuccess} />
        )}
        {route === 'inquiry-form' && <InquiryForm />}
        {(route === 'inquiries' || route === 'analytics' || route === 'insights') && token && (
          <>
            {route === 'inquiries' && (
              <Dashboard
                token={token}
                onLogout={handleLogout}
                onNavigate={handleDashboardNavigate}
              />
            )}
            {route === 'analytics' && (
              <Analytics token={token} onNavigate={handleDashboardNavigate} />
            )}
            {route === 'insights' && (
              <Insights token={token} onNavigate={handleDashboardNavigate} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
