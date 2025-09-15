import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import CV from './pages/CV';
import Practice from './pages/Practice';
import JobApplications from './pages/JobApplications';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Layout from './components/Layout';
export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const handleLogin = () => {
    setIsAuthenticated(true);
  };
  return <Router>
      <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage onLogin={handleLogin} />} />
        <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} />
        {isAuthenticated ? <Route path="/" element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/job-applications" element={<JobApplications />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Route> : <Route path="*" element={<Navigate to="/login" replace />} />}
      </Routes>
    </Router>;
}