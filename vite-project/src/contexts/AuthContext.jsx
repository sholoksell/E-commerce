import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../lib/axios';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    // Return default values instead of throwing error during development
    return {
      customer: null,
      loading: false,
      isAuthenticated: false,
      login: async () => {},
      register: async () => {},
      logout: () => {},
    };
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedCustomer = localStorage.getItem('customer');

    if (token && savedCustomer) {
      setCustomer(JSON.parse(savedCustomer));
      // Skip API call during development without backend
      // fetchCustomer();
    }
    setLoading(false);
  }, []);

  const fetchCustomer = async () => {
    try {
      const response = await api.get('/auth/me');
      setCustomer(response.data);
      localStorage.setItem('customer', JSON.stringify(response.data));
    } catch (error) {
      console.error('Error fetching customer:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, customer: customerData } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('customer', JSON.stringify(customerData));
      setCustomer(customerData);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  };

  const register = async (name, email, phone, password) => {
    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        phone,
        password,
      });
      const { token, customer: customerData } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('customer', JSON.stringify(customerData));
      setCustomer(customerData);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('customer');
    setCustomer(null);
  };

  const updateProfile = async (data) => {
    try {
      const response = await api.put('/auth/profile', data);
      setCustomer(response.data.customer);
      localStorage.setItem('customer', JSON.stringify(response.data.customer));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Update failed',
      };
    }
  };

  const value = {
    customer,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!customer,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
