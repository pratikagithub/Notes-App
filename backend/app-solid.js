// SOLID Principles Implementation for Notes App Backend
// Single Responsibility: Each class has one responsibility
// Open/Closed: Extensible without modification
// Liskov Substitution: Implementations are substitutable
// Interface Segregation: Focused interfaces
// Dependency Inversion: Depend on abstractions

const express = require('express');
const http = require('http');
const cors = require('cors');

// Configuration
const Config = require('./src/config/config');

// Repositories
const UserRepository = require('./src/repositories/UserRepository');
const NoteRepository = require('./src/repositories/NoteRepository');

// Services
const AuthService = require('./src/services/AuthService');
const NoteService = require('./src/services/NoteService');

// Controllers
const AuthController = require('./src/controllers/AuthController');
const NotesController = require('./src/controllers/NotesController');

// Middleware
const AuthMiddleware = require('./src/middleware/AuthMiddleware');
const ErrorMiddleware = require('./src/middleware/ErrorMiddleware');

// Routes
const AuthRoutes = require('./src/routes/AuthRoutes');
const NotesRoutes = require('./src/routes/NotesRoutes');

// WebSocket
const SocketAuthHandler = require('./src/websocket/SocketAuthHandler');
const NotesSocketHandler = require('./src/websocket/NotesSocketHandler');
const SocketManager = require('./src/websocket/SocketManager');

class NotesApp {
  constructor() {
    this.app = express();
    this.server = http.createServer(this.app);
    this.config = new Config();
    this.setupDependencies();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupWebSocket();
    this.setupErrorHandling();
  }

  /**
   * Set up dependency injection
   */
  setupDependencies() {
    // Repositories
    this.userRepository = new UserRepository();
    this.noteRepository = new NoteRepository();

    // Services
    this.authService = new AuthService(this.userRepository, this.config);
    this.noteService = new NoteService(this.noteRepository, this.userRepository);

    // Controllers
    this.authController = new AuthController(this.authService);
    this.notesController = new NotesController(this.noteService);

    // Middleware
    this.authMiddleware = new AuthMiddleware(this.authService);

    // Routes
    this.authRoutes = new AuthRoutes(this.authController, this.authMiddleware);
    this.notesRoutes = new NotesRoutes(this.notesController, this.authMiddleware);

    // WebSocket handlers
    this.socketAuthHandler = new SocketAuthHandler(this.authService);
    this.notesSocketHandler = new NotesSocketHandler(this.noteService);
  }

  /**
   * Set up middleware
   */
  setupMiddleware() {
    // CORS
    this.app.use(cors({
      origin: [this.config.getCORSOrigin(), 'http://localhost:5174', 'http://localhost:5175'],
      credentials: true
    }));

    // Body parser
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    // Request logging
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
      next();
    });
  }

  /**
   * Set up routes
   */
  setupRoutes() {
    // Health check
    this.app.get('/health', (req, res) => {
      res.json({
        success: true,
        message: 'Notes API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      });
    });

    // API routes
    this.app.use('/api/auth', this.authRoutes.getRouter());
    this.app.use('/api/notes', this.notesRoutes.getRouter());

    // 404 handler
    this.app.use('*', ErrorMiddleware.notFound);
  }

  /**
   * Set up WebSocket
   */
  setupWebSocket() {
    this.socketManager = new SocketManager(
      this.server,
      this.socketAuthHandler,
      this.notesSocketHandler,
      this.config
    );
  }

  /**
   * Set up error handling
   */
  setupErrorHandling() {
    // Global error handler
    this.app.use(ErrorMiddleware.handle);

    // Unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      console.error('Unhandled Promise Rejection:', err);
      this.shutdown();
    });

    // Uncaught exceptions
    process.on('uncaughtException', (err) => {
      console.error('Uncaught Exception:', err);
      this.shutdown();
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('SIGTERM received');
      this.shutdown();
    });

    process.on('SIGINT', () => {
      console.log('SIGINT received');
      this.shutdown();
    });
  }

  /**
   * Start the server
   */
  start() {
    const PORT = this.config.getPort();
    
    this.server.listen(PORT, () => {
      console.log(`🚀 Notes App Server running on port ${PORT}`);
      console.log(`📝 API available at http://localhost:${PORT}/api`);
      console.log(`🔌 WebSocket available at ws://localhost:${PORT}`);
      console.log(`🏥 Health check at http://localhost:${PORT}/health`);
      console.log(`🌍 Environment: ${this.config.getNodeEnv()}`);
      console.log(`🎯 CORS Origin: ${this.config.getCORSOrigin()}`);
    });
  }

  /**
   * Graceful shutdown
   */
  shutdown() {
    console.log('Shutting down server...');
    
    this.socketManager.close();
    
    this.server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });

    // Force close after 10 seconds
    setTimeout(() => {
      console.error('Could not close connections in time, forcefully shutting down');
      process.exit(1);
    }, 10000);
  }
}

// Start the application
const notesApp = new NotesApp();
notesApp.start();
