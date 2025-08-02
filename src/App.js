import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import EditIntakePage from './pages/EditIntakePage';

// This special component checks if a user is logged in.
// If not, it redirects them to the login page.
function PrivateRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* These routes are protected */}
          <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
          <Route path="/edit/:id" element={<PrivateRoute><EditIntakePage /></PrivateRoute>} />
          {/* Default route redirects to login or dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </main>
    </AuthProvider>
  );
}

export default App;