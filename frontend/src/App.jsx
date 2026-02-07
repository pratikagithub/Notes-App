import React from 'react';
import { AppProvider } from './contexts/AppContext';
import AuthWrapper from './components/auth/AuthWrapper';
import './App.css';

const App = () => {
  return (
    <AppProvider>
      <AuthWrapper />
    </AppProvider>
  );
};

export default App;