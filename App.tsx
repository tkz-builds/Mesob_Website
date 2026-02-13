
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import PublicHome from './pages/PublicHome';
import MemberPortal from './pages/MemberPortal';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import ChatbotWidget from './components/ChatbotWidget';
import LoanApplicationForm from './components/LoanApplicationForm';
import GlobalLoader from './components/GlobalLoader';
import { User, UserRole } from './types';
import { MOCK_USER, MOCK_ADMIN } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const handleLogin = (role: 'MEMBER' | 'ADMIN') => {
    if (role === 'ADMIN') {
      setUser(MOCK_ADMIN);
    } else {
      setUser(MOCK_USER);
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (isInitializing) {
    return <GlobalLoader onComplete={() => setIsInitializing(false)} />;
  }

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<PublicHome />} />
          <Route 
            path="/login" 
            element={user ? <Navigate to={user.role === UserRole.ADMIN ? "/admin" : "/portal"} /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/portal" 
            element={user?.role === UserRole.MEMBER ? <MemberPortal user={user} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/apply-loan"
            element={user?.role === UserRole.MEMBER ? <LoanApplicationForm savingsBalance={45000} /> : <Navigate to="/login" />}
          />
          <Route 
            path="/admin" 
            element={user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/login" />} 
          />
          <Route path="/about" element={<section className="py-20 text-center"><h1 className="text-4xl font-bold">About Mesob</h1><p className="mt-4 text-slate-600">Digitizing community finance since 2023.</p></section>} />
          <Route path="/services" element={<section className="py-20 text-center"><h1 className="text-4xl font-bold">Our Services</h1><p className="mt-4 text-slate-600">Savings, Loans, and Insurance.</p></section>} />
          <Route path="/faq" element={<section className="py-20 text-center"><h1 className="text-4xl font-bold">Frequently Asked Questions</h1><p className="mt-4 text-slate-600">How can we help you today?</p></section>} />
          <Route path="/contact" element={<section className="py-20 text-center"><h1 className="text-4xl font-bold">Contact Us</h1><p className="mt-4 text-slate-600">Support is available 24/7 via our AI assistant.</p></section>} />
        </Routes>
      </Layout>
      <ChatbotWidget user={user} />
    </Router>
  );
};

export default App;
