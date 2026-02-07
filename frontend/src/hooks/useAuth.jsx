import { useState, useCallback } from 'react';
import { useAppContext } from '../contexts/AppContext';

// Single Responsibility Principle: Only handles authentication logic
// Interface Segregation Principle: Provides only auth-specific functionality
const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, logout, isAuthenticated, user, authService } = useAppContext();

  // Dependency Inversion: Depends on authService abstraction
  const signIn = useCallback(async (email, password) => {
    if (!authService) return { success: false, error: 'Auth service not available' };

    setError('');
    setLoading(true);

    try {
      const result = await authService.login({ email, password });
      
      if (result.success) {
        login(result.data.token, result.data.user);
        return { success: true };
      } else {
        setError(result.message || 'Login failed');
        return { success: false, error: result.message };
      }
    } catch (err) {
      const errorMessage = 'Connection error. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [authService, login]);

  // Open/Closed Principle: Can extend with new auth methods without modification
  const signOut = useCallback(() => {
    logout();
    setError('');
  }, [logout]);

  const clearError = useCallback(() => {
    setError('');
  }, []);

  // Interface Segregation: Return only what's needed for authentication
  return {
    user,
    isAuthenticated,
    loading,
    error,
    signIn,
    signOut,
    clearError
  };
};

export default useAuth;
