// Single Responsibility Principle: Configure and manage WebSocket server
// Open/Closed Principle: Can add new socket handlers without modification
// Dependency Inversion Principle: Depends on handler abstractions

const { Server } = require('socket.io');

class SocketManager {
  constructor(server, socketAuthHandler, notesSocketHandler, config) {
    this.server = server;
    this.socketAuthHandler = socketAuthHandler;
    this.notesSocketHandler = notesSocketHandler;
    this.config = config;
    this.io = null;
    this.setupSocketServer();
  }

  /**
   * Set up Socket.IO server
   */
  setupSocketServer() {
    this.io = new Server(this.server, {
      cors: {
        origin: this.config.getCORSOrigin(),
        methods: ["GET", "POST"],
        credentials: true
      }
    });

    // Set up authentication middleware
    this.io.use((socket, next) => {
      this.socketAuthHandler.optionalAuthenticate(socket, next);
    });

    // Handle connections
    this.io.on('connection', (socket) => {
      this.notesSocketHandler.handleConnection(socket);
    });

    console.log('Socket.IO server initialized');
  }

  /**
   * Get Socket.IO instance
   */
  getIO() {
    return this.io;
  }

  /**
   * Broadcast to all connected sockets
   */
  broadcast(event, data) {
    if (this.io) {
      this.io.emit(event, data);
    }
  }

  /**
   * Broadcast to specific room
   */
  broadcastToRoom(room, event, data) {
    if (this.io) {
      this.io.to(room).emit(event, data);
    }
  }

  /**
   * Get active users count
   */
  getActiveUsersCount() {
    return this.notesSocketHandler.getActiveUsers().length;
  }

  /**
   * Get active users list
   */
  getActiveUsers() {
    return this.notesSocketHandler.getActiveUsers();
  }

  /**
   * Close socket server
   */
  close() {
    if (this.io) {
      this.io.close();
      console.log('Socket.IO server closed');
    }
  }
}

module.exports = SocketManager;
