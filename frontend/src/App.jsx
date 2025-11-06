import React, { useState } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import Login from './components/login/Login';
import Account from './components/pages/Account';
import Dashboard from './components/pages/Dashboard';
import Loans from './components/pages/Loans';
import Register from './components/pages/Register';
import Reports from './components/pages/Reports';
import Transactions from './components/pages/Transactions';
import Transfer from './components/pages/Transfer';
import { AppProvider } from './context/AppContext'; 

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  

  const handleLogout = () => {
    setCurrentPage('login');
  };

  const renderPage = () => {
    if (currentPage === 'login') {
      return <Login onNavigate={setCurrentPage} />;
    }

    if (currentPage === 'register') {
      return <Register onNavigate={setCurrentPage} />;
    }

    // Dashboard pages with layout
    return (
      <DashboardLayout currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout}>
        {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
        {currentPage === 'account' && <Account />}
        {currentPage === 'transfer' && <Transfer />}
        {currentPage === 'transactions' && <Transactions />}
        {currentPage === 'loans' && <Loans />}
        {currentPage === 'reports' && <Reports />}
      </DashboardLayout>
    );
  };

  return <AppProvider>{renderPage()}</AppProvider>;
};

export default App;
