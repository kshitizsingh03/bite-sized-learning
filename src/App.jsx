import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Feed from './pages/Feed';
import Search from './pages/Search';
import Courses from './pages/Courses';
import Profile from './pages/Profile';
import LoginPage from './pages/LoginPage';
import './App.css';

// Wrapper to handle redirection logic inside Router
const AppContent = () => {
  const [userRole, setUserRole] = useState(null); // 'learner' or 'creator'
  const navigate = useNavigate();

  const handleLogin = (role) => {
    setUserRole(role);
    if (role === 'creator') {
      navigate('/profile');
    } else {
      navigate('/');
    }
  };

  // Protect routes
  useEffect(() => {
    if (!userRole && window.location.pathname !== '/login') {
      navigate('/login');
    }
  }, [userRole, navigate]);

  return (
    <div className="app-container">
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

        <Route path="/" element={<Layout isCreatorMode={userRole === 'creator'} />}>
          <Route index element={<Feed />} />
          <Route path="search" element={<Search />} />
          <Route path="courses" element={<Courses />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
