import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    const response = await api.login(credentials);
    const jwt = response.data.token; // Changed from response.data.jwt to match your AuthResponse
    localStorage.setItem('token', jwt);
    setToken(jwt);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/login');
  };

  const value = { token, login: handleLogin, logout: handleLogout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};