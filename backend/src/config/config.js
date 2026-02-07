class Config {
  constructor() {
    this.JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
    this.PORT = process.env.PORT || 5000;
    this.CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
    this.NODE_ENV = process.env.NODE_ENV || 'development';
    this.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';
  }

  /**
   * Get JWT secret
   * @returns {string} JWT secret key
   */
  getJWTSecret() {
    return this.JWT_SECRET;
  }

  /**
   * Get server port
   * @returns {number} Server port
   */
  getPort() {
    return this.PORT;
  }

  /**
   * Get CORS origin
   * @returns {string} CORS origin URL
   */
  getCORSOrigin() {
    return this.CORS_ORIGIN;
  }

  /**
   * Get environment
   * @returns {string} Node environment
   */
  getNodeEnv() {
    return this.NODE_ENV;
  }

  /**
   * Get JWT expiration time
   * @returns {string} JWT expiration
   */
  getJWTExpiresIn() {
    return this.JWT_EXPIRES_IN;
  }

  /**
   * Check if running in development
   * @returns {boolean} True if development environment
   */
  isDevelopment() {
    return this.NODE_ENV === 'development';
  }

  /**
   * Check if running in production
   * @returns {boolean} True if production environment
   */
  isProduction() {
    return this.NODE_ENV === 'production';
  }
}

module.exports = Config;
