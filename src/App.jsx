import React, { useState } from 'react';
import Navbar from './components/navbar';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import EnhancerPage from './components/EnhancerPage';
import HistoryPage from './components/HistoryPage';
import AnalyticsPage from './components/AnalyticsPage';
import SettingsPage from './components/SettingsPage';


function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [processingHistory, setProcessingHistory] = useState([]);

  const handleLogin = (email) => {
    setUsername(email.split('@')[0]);
    setIsLoggedIn(true);
    setCurrentPage('enhancer');
  };

  const handleSignup = (name) => {
    setUsername(name);
    setIsLoggedIn(true);
    setCurrentPage('enhancer');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
    setUsername('');
    setProcessingHistory([]);
  };

  const addToHistory = (historyItem) => {
    setProcessingHistory([historyItem, ...processingHistory]);
  };

  if (!isLoggedIn) {
    if (currentPage === 'signup') {
      return <SignupPage onSignup={handleSignup} onSwitchToLogin={() => setCurrentPage('login')} />;
    }
    return <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage('signup')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        username={username}
        onLogout={handleLogout}
      />
      
      {currentPage === 'enhancer' && (
        <EnhancerPage addToHistory={addToHistory} />
      )}
      {currentPage === 'history' && (
        <HistoryPage processingHistory={processingHistory} />
      )}
      {currentPage === 'analytics' && (
        <AnalyticsPage processingHistory={processingHistory} />
      )}
      {currentPage === 'gallery' && (
        <GalleryPage />
      )}
      {currentPage === 'settings' && (
        <SettingsPage username={username} />
      )}
    </div>
  );
}

export default App;