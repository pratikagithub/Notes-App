import React, { useState, useEffect, useContext, createContext } from 'react';
import AuthService from '../services/AuthService';
import NotesService from '../services/NotesService';
import SocketService from '../services/SocketService';

// Dependency Inversion Principle: Context depends on service abstractions
const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

// API base URL
export const API_BASE = 'http://localhost:5000';

// Single Responsibility Principle: Provider only manages state and service coordination
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [notes, setNotes] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Service instances - Dependency Injection
  const [authService] = useState(() => new AuthService(API_BASE));
  const [notesService] = useState(() => new NotesService(API_BASE));
  const [socketService] = useState(() => new SocketService(API_BASE));

  // Initialize authentication state
  useEffect(() => {
    const storedAuth = authService.getStoredAuth();
    if (storedAuth) {
      setToken(storedAuth.token);
      setUser(storedAuth.user);
      setIsAuthenticated(true);
    }
  }, [authService]);

  // Initialize socket connection when authenticated
  useEffect(() => {
    if (token && user) {
      // Set up socket event handlers
      socketService.on('onlineUsers', (users) => {
        setOnlineUsers(users);
      });

      socketService.on('noteCreated', (note) => {
        setNotes(prev => [note, ...prev]);
      });

      socketService.on('noteUpdated', (update) => {
        setNotes(prev => prev.map(note => 
          note.id === update.noteId 
            ? { ...note, content: update.content, title: update.title, updatedAt: update.updatedAt }
            : note
        ));
      });

      // Connect to socket
      socketService.connect(token).catch(console.error);

      return () => {
        socketService.disconnect();
      };
    }
  }, [token, user, socketService]);

  // Single Responsibility: Each function has one clear purpose
  const login = (token, userData) => {
    authService.storeAuth(token, userData);
    setToken(token);
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    authService.clearAuth();
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    setNotes([]);
    setOnlineUsers([]);
    socketService.disconnect();
  };

  // Interface Segregation: Provide only what consumers need
  const value = {
    // State
    user,
    token,
    notes,
    onlineUsers,
    loading,
    isAuthenticated,
    
    // Actions
    login,
    logout,
    setNotes,
    setLoading,
    
    // Services (for components that need direct access)
    authService,
    notesService,
    socketService
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
