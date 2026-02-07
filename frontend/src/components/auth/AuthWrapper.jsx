import React from 'react';
import { useAppContext } from '../../contexts/AppContext';
import LoginPage from './LoginPage';
import Dashboard from '../layout/Dashboard';

const AuthWrapper = () => {
  const { isAuthenticated, loading } = useAppContext();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
          <div className="text-lg text-gray-600">Loading your workspace...</div>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <Dashboard /> : <LoginPage />;
};

export default AuthWrapper;
