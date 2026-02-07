class AuthMiddleware {
  constructor(authService) {
    this.authService = authService;
    
    // Bind methods to preserve context
    this.authenticate = this.authenticate.bind(this);
    this.optionalAuth = this.optionalAuth.bind(this);
  }

  /**
   * Required authentication middleware
   * Rejects request if no valid token
   */
  async authenticate(req, res, next) {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Authentication token required'
        });
      }

      const token = authHeader.split(' ')[1];
      
      if (!token) {
        return res.status(401).json({
          success: false,
          message: 'Authentication token required'
        });
      }

      // Verify token through auth service
      const result = await this.authService.verifyToken(token);

      if (!result.success) {
        return res.status(401).json({
          success: false,
          message: 'Invalid or expired token'
        });
      }

      // Add user to request object
      req.user = result.data;
      next();
    } catch (error) {
      console.error('Authentication middleware error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  /**
   * Optional authentication middleware
   * Continues even if no token, but adds user if valid token provided
   */
  async optionalAuth(req, res, next) {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        req.user = null;
        return next();
      }

      const token = authHeader.split(' ')[1];
      
      if (!token) {
        req.user = null;
        return next();
      }

      // Verify token through auth service
      const result = await this.authService.verifyToken(token);

      if (result.success) {
        req.user = result.data;
      } else {
        req.user = null;
      }

      next();
    } catch (error) {
      console.error('Optional authentication middleware error:', error);
      req.user = null;
      next();
    }
  }
}

module.exports = AuthMiddleware;
