class SocketAuthHandler {
  constructor(authService) {
    this.authService = authService;
  }

  /**
   * Authenticate socket connection
   * @param {Object} socket - Socket.IO socket instance
   * @param {Function} next - Next middleware function
   */
  async authenticate(socket, next) {
    try {
      const token = socket.handshake.auth.token || 
                   socket.handshake.headers.authorization?.split(' ')[1];

      if (!token) {
        return next(new Error('Authentication token required'));
      }

      // Verify token through auth service
      const result = await this.authService.verifyToken(token);

      if (!result.success) {
        return next(new Error('Invalid or expired token'));
      }

      // Add user to socket instance
      socket.user = result.user;
      next();
    } catch (error) {
      console.error('Socket authentication error:', error);
      next(new Error('Authentication failed'));
    }
  }

  /**
   * Optional authentication for socket
   * Continues even if no token, but adds user if valid token provided
   */
  async optionalAuthenticate(socket, next) {
    try {
      const token = socket.handshake.auth.token || 
                   socket.handshake.headers.authorization?.split(' ')[1];

      if (!token) {
        socket.user = null;
        return next();
      }

      // Verify token through auth service
      const result = await this.authService.verifyToken(token);

      if (result.success) {
        socket.user = result.user;
      } else {
        socket.user = null;
      }

      next();
    } catch (error) {
      console.error('Optional socket authentication error:', error);
      socket.user = null;
      next();
    }
  }
}

module.exports = SocketAuthHandler;
